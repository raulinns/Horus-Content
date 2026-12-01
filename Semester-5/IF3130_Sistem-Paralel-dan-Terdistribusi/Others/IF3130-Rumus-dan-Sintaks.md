# IF3130 — Rumus dan Sintaks Utama

Ringkasan rumus dan sintaks utama materi Sistem Paralel dan Terdistribusi.

## 1. Konsep dasar

### Amdahl's Law

~~~text
S(p) = 1 / ((1 - P) + P/p)
Smax = 1 / (1 - P)
Tpar = Ts + Tparallel_work/p
Tpar = 0.2n + 0.8n/p
S = Tserial / Tparallel
E = S / p
E = Tserial / (p * Tparallel)
~~~

Reduksi pohon:

~~~text
stages = ceil(log2(p))
jumlah operasi penggabungan ≈ p - 1
jalur kritis = O(log p)
~~~

Kapasitas paralel teoretis:

~~~text
capacity = cores * hardware_threads_per_core
           * vector_width_bits / element_width_bits
~~~

## 2. Parallel hardware

Pipeline dengan k tahap dan N instruksi:

~~~text
C = k + N - 1
C = k + ceil(N/w) - 1       (issue width w)
CPI = C / N
CPI ideal ≈ 1/w             (N besar)
Tpipeline = C * cycle_time
Tserial = N * k * cycle_time
~~~

Latensi dan bandwidth:

~~~text
Tmessage = latency + message_size / bandwidth
Tmessage = l + n/b
~~~

## 3. Distributed memory dan MPI

### Compile dan eksekusi

~~~bash
mpicc -g -Wall -o program program.c
mpiexec -n 4 ./program
~~~

### Inisialisasi dan rank

~~~c
#include <mpi.h>

MPI_Init(&argc, &argv);

int rank, size;
MPI_Comm_rank(MPI_COMM_WORLD, &rank);
MPI_Comm_size(MPI_COMM_WORLD, &size);

MPI_Finalize();
~~~

### Point-to-point

~~~c
MPI_Send(
    buffer, count, datatype,
    destination, tag, communicator
);

MPI_Status status;
MPI_Recv(
    buffer, count, datatype,
    source, tag, communicator, &status
);

MPI_Ssend(
    buffer, count, datatype,
    destination, tag, MPI_COMM_WORLD
);

MPI_Sendrecv(
    send_buffer, send_count, send_type,
    destination, send_tag,
    recv_buffer, recv_count, recv_type,
    source, recv_tag,
    MPI_COMM_WORLD, &status
);
~~~

### Collective

~~~c
MPI_Bcast(buffer, count, datatype, root, MPI_COMM_WORLD);

MPI_Scatter(
    send_buffer, send_count, send_type,
    recv_buffer, recv_count, recv_type,
    root, MPI_COMM_WORLD
);

MPI_Gather(
    send_buffer, send_count, send_type,
    recv_buffer, recv_count, recv_type,
    root, MPI_COMM_WORLD
);

MPI_Allgather(
    send_buffer, send_count, send_type,
    recv_buffer, recv_count, recv_type,
    MPI_COMM_WORLD
);

MPI_Reduce(
    &local_value, &global_value, count,
    datatype, operation, root, MPI_COMM_WORLD
);

MPI_Allreduce(
    &local_value, &global_value, count,
    datatype, operation, MPI_COMM_WORLD
);

MPI_Barrier(MPI_COMM_WORLD);
~~~

Operasi umum: MPI_SUM, MPI_PROD, MPI_MAX, MPI_MIN, MPI_LAND, MPI_LOR, MPI_BAND, MPI_BOR.

### Trapezoidal rule

~~~text
h = (b - a) / n
integral ≈ h * ((f(a) + f(b))/2 + sum(f(a + i*h)), i = 1..n-1)
nlocal ≈ n/p
Tparallel ≈ Tserial/p + Tcommunication + Tsynchronization
~~~

### Derived datatype

~~~c
MPI_Datatype point_type;

MPI_Type_create_struct(
    count, block_lengths, displacements,
    types, &point_type
);

MPI_Type_commit(&point_type);
/* gunakan dalam MPI_Send/MPI_Recv */
MPI_Type_free(&point_type);
~~~

### Pengukuran dan scalability

~~~c
double start = MPI_Wtime();
/* kode yang diukur */
double finish = MPI_Wtime();
double elapsed = finish - start;
~~~

Strong scaling: ukuran masalah tetap saat jumlah proses bertambah.  
Weak scaling: ukuran masalah bertambah sebanding dengan jumlah proses.

## 4. Shared memory dan Pthreads

### Thread

~~~c
pthread_t thread;

pthread_create(
    &thread, NULL,
    thread_function, argument
);

pthread_join(thread, NULL);

void* thread_function(void* arg) {
    /* pekerjaan */
    return NULL;
}
~~~

### Mutex

~~~c
pthread_mutex_t mutex;
pthread_mutex_init(&mutex, NULL);

pthread_mutex_lock(&mutex);
/* critical section */
pthread_mutex_unlock(&mutex);

pthread_mutex_destroy(&mutex);
~~~

### Condition variable, read-write lock, barrier

~~~c
pthread_cond_t condition;

pthread_mutex_lock(&mutex);
while (!ready) {
    pthread_cond_wait(&condition, &mutex);
}
pthread_mutex_unlock(&mutex);

pthread_cond_signal(&condition);
pthread_cond_broadcast(&condition);
~~~

~~~c
pthread_rwlock_rdlock(&rwlock);
/* operasi membaca */
pthread_rwlock_unlock(&rwlock);

pthread_rwlock_wrlock(&rwlock);
/* operasi menulis */
pthread_rwlock_unlock(&rwlock);

pthread_barrier_wait(&barrier);
~~~

Counter ideal:

~~~text
Cexpected = C0 + jumlah_thread * increment_per_thread
~~~

## 5. OpenMP

### Compile dan parallel region

~~~bash
gcc -fopenmp program.c -o program
~~~

~~~c
#pragma omp parallel
{
    /* semua thread */
}

#pragma omp parallel num_threads(4)
{
    /* empat thread */
}

int id = omp_get_thread_num();
int count = omp_get_num_threads();
~~~

### Loop, scope, dan reduction

~~~c
#pragma omp parallel for
for (int i = 0; i < n; i++) {
    work(i);
}

#pragma omp parallel
{
    #pragma omp for
    for (int i = 0; i < n; i++) {
        work(i);
    }
}

#pragma omp parallel shared(a, b) private(temp)
{
    /* kode */
}

#pragma omp parallel for reduction(+:sum)
for (int i = 0; i < n; i++) {
    sum += data[i];
}
~~~

### Critical dan atomic

~~~c
#pragma omp critical
{
    count++;
}

#pragma omp atomic
count++;
~~~

### Scheduling

~~~c
#pragma omp parallel for schedule(static)
for (...) { ... }

#pragma omp parallel for schedule(static, 4)
for (...) { ... }

#pragma omp parallel for schedule(dynamic, 4)
for (...) { ... }

#pragma omp parallel for schedule(guided)
for (...) { ... }

#pragma omp parallel for schedule(runtime)
for (...) { ... }
~~~

~~~bash
export OMP_SCHEDULE="dynamic,4"
~~~

### Synchronization dan task

~~~c
#pragma omp barrier

#pragma omp for nowait
for (...) { ... }

#pragma omp single
{
    /* satu thread */
}

#pragma omp master
{
    /* master thread */
}

#pragma omp parallel sections
{
    #pragma omp section
    { task_a(); }

    #pragma omp section
    { task_b(); }
}

#pragma omp parallel
{
    #pragma omp single
    {
        #pragma omp task
        task_a();

        #pragma omp task
        task_b();

        #pragma omp taskwait
    }
}
~~~

## 6. Vectorization

Vector length:

~~~text
vector_length = vector_width_bits / element_width_bits
~~~

Contoh:

~~~text
AVX512 + double: 512/64 = 8 elemen
AVX512 + float: 512/32 = 16 elemen
~~~

~~~c
#pragma omp simd
for (int i = 0; i < n; i++) {
    c[i] = a[i] + b[i];
}

#pragma omp simd reduction(+:sum)
for (int i = 0; i < n; i++) {
    sum += a[i];
}

#pragma omp simd safelen(4)
#pragma omp simd simdlen(8)
~~~

Alignment:

~~~c
double a[N] __attribute__((aligned(64)));
~~~

Pola loop:

~~~text
peel loop → main vector loop → remainder loop
~~~

## 7. GPU

### Grid, block, warp

~~~text
Gx = ceil(N / Bx)
Gx = ceil(width / Bx)
Gy = ceil(height / By)
threads_per_block = Bx * By
warps_per_block = ceil(threads_per_block / 32)
total_warps = Gx * Gy * warps_per_block
~~~

### Index dan boundary

~~~c
int i = blockIdx.x * blockDim.x + threadIdx.x;

int col = blockIdx.x * blockDim.x + threadIdx.x;
int row = blockIdx.y * blockDim.y + threadIdx.y;
int index = row * width + col;

if (i < N) {
    output[i] = input[i];
}

if (row < height && col < width) {
    output[row * width + col] = input[row * width + col];
}
~~~

### Matrix multiplication dan tiling

~~~c
C[row * width + col] = 0;

for (int k = 0; k < width; k++) {
    C[row * width + col] +=
        A[row * width + k] * B[k * width + col];
}
~~~

~~~text
C[row,col] = sum(A[row,k] * B[k,col])
reuse_factor ≈ T
relative_bandwidth ≈ 1/T
~~~

Untuk tile 32 x 32, bandwidth relatif ideal sekitar 1/32.

## 8. CUDA

### Compile, qualifier, kernel, launch

~~~bash
nvcc program.cu -o program
~~~

~~~c
__global__ void kernel();
__device__ float function();
__host__ void function();
~~~

~~~c
__global__ void vector_add(
    float* A, float* B, float* C, int N
) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;

    if (i < N) {
        C[i] = A[i] + B[i];
    }
}

vector_add<<<grid_size, block_size>>>(d_A, d_B, d_C, N);
~~~

### Konfigurasi dua dimensi

~~~c
dim3 block_dim(16, 16);
dim3 grid_dim(
    (width + block_dim.x - 1) / block_dim.x,
    (height + block_dim.y - 1) / block_dim.y
);

kernel<<<grid_dim, block_dim>>>(...);
~~~

### Alokasi dan transfer memory

~~~c
float *h_A;
float *d_A;

h_A = (float*) malloc(N * sizeof(float));

cudaMalloc(
    (void**)&d_A,
    N * sizeof(float)
);

cudaMemcpy(
    d_A, h_A,
    N * sizeof(float),
    cudaMemcpyHostToDevice
);

cudaMemcpy(
    h_A, d_A,
    N * sizeof(float),
    cudaMemcpyDeviceToHost
);
~~~

### Sinkronisasi dan memory

~~~c
cudaDeviceSynchronize();
cudaMemset(d_A, 0, N * sizeof(float));

free(h_A);
cudaFree(d_A);

__shared__ float tile[32][32];
__constant__ float constants[32];

__syncthreads();
~~~

### Dua elemen per thread

~~~c
int i =
    (blockIdx.x * blockDim.x + threadIdx.x) * 2;

if (i < N) {
    C[i] = A[i] + B[i];
}

if (i + 1 < N) {
    C[i + 1] = A[i + 1] + B[i + 1];
}
~~~

## 9. Pemilihan model

| Kasus | Model |
|---|---|
| Memori terpisah antarnode | MPI |
| Thread dalam satu node | OpenMP/Pthreads |
| Operasi array seragam | SIMD/vectorization |
| Jutaan data dengan operasi sama | GPU/CUDA |
| Banyak task berbeda | OpenMP sections/task |
| Semua proses membutuhkan hasil global | MPI_Allreduce |
| Hanya root membutuhkan hasil | MPI_Reduce |
| Satu data sama ke semua proses | MPI_Bcast |
| Data dibagi ke proses | MPI_Scatter |
| Banyak reader, sedikit writer | Read-write lock |
| Operasi sederhana pada satu variabel | Atomic/reduction |
| Blok operasi kompleks | Mutex/critical |

