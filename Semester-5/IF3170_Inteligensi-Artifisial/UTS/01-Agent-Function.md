# Agent, Percept, Sensor, dan Actuator

Agent menerima *percepts* dari environment melalui sensor dan memengaruhi environment melalui actuator. *Agent function* memetakan seluruh percept sequence ke action:

$$f:P^*\rightarrow A$$

Agent program adalah implementasi konkret fungsi tersebut. Pada vacuum world, percept berupa lokasi dan status kotor; action dapat berupa `Left`, `Right`, `Suck`, dan `NoOp`.

## Keterkaitan

- [[Catatan/02-Rational-Agent|Rational agent]]
- [[Catatan/03-PEAS|PEAS]]
