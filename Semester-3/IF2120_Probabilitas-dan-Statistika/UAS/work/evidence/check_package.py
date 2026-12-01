"""Mechanical checks for generic learning-note/v1 packages (authoring QA only)."""
import json, re, sys, os, xml.dom.minidom
def topo(g):
    cs=g["concepts"]; placed=[]; S=set()
    while len(placed)<len(cs):
        for c in cs:
            if c["id"] in S: continue
            deps=c["prerequisites"]+([c["parent"]] if c["parent"] else [])
            if all(d in S for d in deps): placed.append(c["id"]); S.add(c["id"]); break
        else: raise SystemExit("cycle/unresolved")
    return placed
ok=True
def bad(m):
    global ok; ok=False; print("FAIL",m)
for pkg in sys.argv[1:]:
    J=lambda p: json.load(open(os.path.join(pkg,p)))
    man=J("content-package.json"); g=J("graph.json"); refs=J("references.json")
    md=open(os.path.join(pkg,"index.md")).read()
    fm=md.split("---")[1]
    src={s["id"] for s in refs["sources"]}
    idre=re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    cids=[c["id"] for c in g["concepts"]]
    if len(set(cids))!=len(cids): bad("dup concept")
    for i in cids+[p["id"] for p in g["propositions"]]+[c["id"] for c in g["chains"]]:
        if not idre.match(i): bad("id "+i)
    if g["outline"]!=topo(g): bad("outline not stable topo")
    pids={p["id"] for p in g["propositions"]}
    for p in g["propositions"]:
        if p["concept_id"] not in cids: bad("prop concept "+p["id"])
    for c in g["chains"]:
        for x in c["premises"]+[c["conclusion"]]:
            if x not in pids: bad("chain ref "+x)
    allrefs=[r for o in g["concepts"]+g["propositions"]+g["chains"] for r in o["source_refs"]]
    for r in allrefs:
        if r not in src: bad("graph src "+r)
    anchors=re.findall(r"\{#([a-z0-9-]+)\}",md)
    for c in g["concepts"]:
        if anchors.count(c["heading_id"])!=1: bad("heading "+c["heading_id"])
    if len(set(anchors))!=len(anchors): bad("dup anchor")
    for k in ("status: draft","schema_version: learning-note/v1","required: true"):
        if k not in fm: bad("fm "+k)
    m=re.search(r"concept_ids: \[(.*)\]",fm); 
    if [x.strip() for x in m.group(1).split(",")]!=g["outline"] and set(x.strip() for x in m.group(1).split(","))!=set(cids): bad("fm concept_ids")
    for r in re.search(r"source_refs: \[(.*)\]",fm).group(1).split(","):
        if r.strip() not in src: bad("fm src "+r)
    for code in re.findall(r"`([a-z0-9-]+)`",md):
        if code.startswith(("slide","walpole","rencana","pr4")) and code not in src: bad("inline src "+code)
    dref=[x.strip() for x in re.search(r"diagram_refs: \[(.*)\]",fm).group(1).split(",") if x.strip()]
    mids=[d["id"] for d in man["diagrams"]]
    if dref!=mids: bad("diagram refs mismatch")
    for d in man["diagrams"]:
        dm=json.load(open(os.path.join(pkg,d["manifest"])))
        if dm["id"]!=d["id"]: bad("diagram id")
        base=os.path.dirname(os.path.join(pkg,d["manifest"]))
        for f in (dm["file"],dm["editable_source"]):
            if not os.path.exists(os.path.join(base,f)): bad("missing "+f)
        s=open(os.path.join(base,dm["file"])).read(); xml.dom.minidom.parseString(s)
        for need in ("viewBox","<title","<desc",'role="img"'):
            if need not in s: bad("svg "+need)
        for ban in ("<script","foreignObject","http://w","https://"," on"):
            if ban in s.replace("http://www.w3.org/2000/svg",""): bad("svg banned "+ban)
        for c in dm["concept_ids"]:
            if c not in cids: bad("diagram concept "+c)
    for did in re.findall(r':::diagram\{id="([^"]+)"\}',md):
        if did not in mids: bad("directive "+did)
    for sec in re.findall(r"::(note|warning)\[([^\]]*)\]",md):
        if sec not in (("note","Contoh"),("warning","Miskonsepsi umum")): bad("callout "+str(sec))
    if re.search(r":::(?!note|warning|diagram|demo|knowledge-graph|learning-outline)\w",md): bad("unknown directive")
    opens=len(re.findall(r"^:::\S",md,re.M)); closes=len(re.findall(r"^:::\s*$",md,re.M))
    if opens!=closes: bad(f"directive balance {opens}/{closes}")
    if "/home/" in md or any("/home/" in open(os.path.join(dp,f)).read() for dp,_,fs in os.walk(pkg) for f in fs if f.endswith((".json",".svg",".md"))): bad("absolute path")
    print(pkg, "concepts",len(cids),"props",len(pids),"chains",len(g["chains"]),"callouts",len(re.findall(r"^:::(note|warning)",md,re.M)))
print("RESULT", "PASS" if ok else "FAIL")
