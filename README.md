# BÀI TẬP LỚN HỌC PHẦN PHÁT TRIỂN ỨNG DỤNG TRÊN NỀN WEB

> **ĐỀ TÀI:** XÂY DỰNG HẠ TẦNG MÁY CHỦ MICROSERVICES ĐA TÊN MIỀN (MULTI-DOMAIN HOSTING) VÀ PHÁT TRIỂN, TÍCH HỢP DỊCH VỤ RESTFUL API TRÊN NỀN TẢNG NODE-RED

---

## THÔNG TIN SINH VIÊN THỰC HIỆN

| Hạng mục | Thông tin chi tiết |
| :--- | :--- |
| **Trường / Khoa** | Trường Đại học Kỹ thuật Công nghiệp — Khoa Điện tử |
| **Bộ môn** | Công nghệ Thông tin |
| **Họ và tên sinh viên** | Hoàng Đình Hiếu |
| **Mã số sinh viên (MSSV)** | `K235480106025` |
| **Lớp** | `K59.KMT.K01` |
| **Học phần** | Lập trình web |
| **Tên dự án / Repository** | `K235480106025_HoangDinhHieu_BT_LTWeb` |
| **Kho lưu trữ GitHub (Public)** | `https://github.com/HoangDinhHieu/K235480106025_HoangDinhHieu_BT_LTWeb` |
| **Website 1 (Multi-domain + API)** | `https://lab1.ngaymaiconang.id.vn` |
| **Website 2 (Multi-domain độc lập)** | `https://lab2.ngaymaiconang.id.vn` |
| **RESTful API Endpoint** | `https://lab1.ngaymaiconang.id.vn/api/tacke` |
| **Thời hạn hoàn thành & nộp bài** | 04/12/2026 |

---

## MỤC LỤC

- [LỜI MỞ ĐẦU VÀ MỤC TIÊU ĐỀ TÀI](#lời-mở-đầu-và-mục-tiêu-đề-tài)
- [DANH MỤC CÁC TỪ VIẾT TẮT](#danh-mục-các-từ-viết-tắt)
- [TỔNG QUAN KIẾN TRÚC HỆ THỐNG VÀ LỰA CHỌN CÔNG NGHỆ](#tổng-quan-kiến-trúc-hệ-thống-và-lựa-chọn-công-nghệ)
- [BÀI TẬP 1: XÂY DỰNG HẠ TẦNG MÁY CHỦ VÀ TRIỂN KHAI ĐA TÊN MIỀN (MULTI-DOMAIN HOSTING)](#bài-tập-1-xây-dựng-hạ-tầng-máy-chủ-và-triển-khai-đa-tên-miền-multi-domain-hosting)
  - [1.1. Cơ sở lý thuyết về ảo hóa Linux, Container và Multi-domain Hosting](#11-cơ-sở-lý-thuyết-về-ảo-hóa-linux-container-và-multi-domain-hosting)
  - [1.2. Thiết lập môi trường hệ điều hành Linux (WSL2 Ubuntu) và cài đặt Docker, Docker Compose](#12-thiết-lập-môi-trường-hệ-điều-hành-linux-wsl2-ubuntu-và-cài-đặt-docker-docker-compose)
  - [1.3. Tổ chức cấu trúc dự án định danh và triển khai 05 dịch vụ Microservices](#13-tổ-chức-cấu-trúc-dự-án-định-danh-và-triển-khai-05-dịch-vụ-microservices)
  - [1.4. Công khai tên miền thật ra Internet qua Cloudflare Tunnel và kiểm chứng MariaDB/phpMyAdmin](#14-công-khai-tên-miền-thật-ra-internet-qua-cloudflare-tunnel-và-kiểm-chứng-mariadbphpmyadmin)
  - [1.5. Cấu hình Nginx Multi-domain Hosting và xây dựng giao diện 02 Website độc lập](#15-cấu-hình-nginx-multi-domain-hosting-và-xây-dựng-giao-diện-02-website-độc-lập)
  - [1.6. Tổng kết và bài học kinh nghiệm (Bài tập 1)](#16-tổng-kết-và-bài-học-kinh-nghiệm-bài-tập-1)
- [BÀI TẬP 2: XÂY DỰNG VÀ TÍCH HỢP DỊCH VỤ API TRÊN NỀN TẢNG NODE-RED](#bài-tập-2-xây-dựng-và-tích-hợp-dịch-vụ-api-trên-nền-tảng-node-red)
  - [2.1. Cơ sở lý thuyết về RESTful API, Node-RED, CORS, Mixed Content và Reverse Proxy](#21-cơ-sở-lý-thuyết-về-restful-api-node-red-cors-mixed-content-và-reverse-proxy)
  - [2.2. Thiết kế thuật toán xử lý dữ liệu và phát triển Backend API trên Node-RED](#22-thiết-kế-thuật-toán-xử-lý-dữ-liệu-và-phát-triển-backend-api-trên-node-red)
  - [2.3. Định tuyến API qua Nginx Reverse Proxy trên tên miền thật](#23-định-tuyến-api-qua-nginx-reverse-proxy-trên-tên-miền-thật)
  - [2.4. Lập trình tích hợp Frontend bằng JavaScript (Fetch API) và kiểm thử toàn diện](#24-lập-trình-tích-hợp-frontend-bằng-javascript-fetch-api-và-kiểm-thử-toàn-diện)
  - [2.5. Tổng kết và bài học kinh nghiệm (Bài tập 2)](#25-tổng-kết-và-bài-học-kinh-nghiệm-bài-tập-2)
- [PHỤ LỤC: TỔNG HỢP CÁC LỆNH QUẢN TRỊ VÀ VẬN HÀNH HỆ THỐNG](#phụ-lục-tổng-hợp-các-lệnh-quản-trị-và-vận-hành-hệ-thống)
- [KẾT LUẬN CHUNG VÀ HƯỚNG PHÁT TRIỂN](#kết-luận-chung-và-hướng-phát-triển)
- [TÀI LIỆU THAM KHẢO](#tài-liệu-tham-khảo)

---

## LỜI MỞ ĐẦU VÀ MỤC TIÊU ĐỀ TÀI

Trong bối cảnh công nghệ điện toán đám mây và kiến trúc hướng dịch vụ ngày càng giữ vai trò chủ đạo, một kỹ sư công nghệ thông tin và kỹ thuật máy tính khi xây dựng ứng dụng Web không chỉ dừng lại ở việc thiết kế trang tĩnh HTML/CSS hay viết hàm xử lý phía máy chủ đơn lẻ, mà cần làm chủ trọn vẹn chuỗi quy trình triển khai thực tế (**Full-stack & DevOps căn bản**): từ thiết lập môi trường hệ điều hành máy chủ Linux, đóng gói đa dịch vụ độc lập bằng công nghệ Container, cấu hình máy chủ Web phục vụ đồng thời nhiều tên miền, bảo mật kênh truyền bằng HTTPS cho đến thiết kế giao diện lập trình ứng dụng (RESTful API) và tích hợp bất đồng bộ với trình duyệt người dùng.

Bài tập lớn học phần **Lập trình web** được thực hiện nhằm giải quyết một bài toán thực tiễn hoàn chỉnh gồm 02 phần kế thừa trực tiếp lẫn nhau:

1. **Mục tiêu Bài tập 1 (Xây dựng hạ tầng máy chủ & Multi-domain Hosting):**
   - Khởi tạo môi trường ảo hóa hệ điều hành Linux ổn định bằng **WSL2 Ubuntu** ngay trên máy tính cá nhân.
   - Cài đặt và cấu hình hoàn chỉnh bộ công cụ điều phối container **Docker Engine** và **Docker Compose v2**.
   - Tổ chức dự án chuẩn định danh (`K235480106025_HoangDinhHieu_BT_LTWeb`) và triển khai đồng thời 05 dịch vụ Microservices: `nginx`, `nodered`, `mariadb`, `phpmyadmin`, `cloudflared` thông qua tệp `docker-compose.yml`.
   - Cấu hình **Nginx Virtual Host** kết hợp **Cloudflare Tunnel** để vận hành độc lập 02 website hiển thị rõ thông tin cá nhân của sinh viên trên 02 tên miền phụ thực tế (`https://lab1.ngaymaiconang.id.vn` và `https://lab2.ngaymaiconang.id.vn`).

2. **Mục tiêu Bài tập 2 (Xây dựng & tích hợp dịch vụ RESTful API):**
   - Kế thừa trực tiếp container `nodered` và `nginx` của Bài tập 1 để phát triển dịch vụ Backend RESTful API tại endpoint `/api/tacke` sử dụng bộ ba node `http in`, `function`, `http response`.
   - Tự thiết kế thuật toán xử lý dữ liệu động trong node `function` (hỗ trợ tìm kiếm theo từ khóa, phân hạng mức đóng góp tự động, sắp xếp giảm dần theo số tiền và tính toán thống kê tổng tiền, trung bình).
   - Cấu hình **Nginx Reverse Proxy** (`location /api/` và `proxy_pass`) để định tuyến yêu cầu từ trình duyệt tới Node-RED, loại bỏ triệt để các rào cản bảo mật trình duyệt gồm **CORS** và **Mixed Content**.
   - Lập trình mã nguồn JavaScript hiện đại sử dụng **Fetch API** (`async/await`) nhúng vào Website 1 để truy vấn, xử lý dữ liệu JSON và hiển thị kết quả trực quan lên bảng giao diện HTML.

---

## DANH MỤC CÁC TỪ VIẾT TẮT

| Từ viết tắt | Tiếng Anh đầy đủ | Giải nghĩa tiếng Việt |
| :---: | :--- | :--- |
| **API** | Application Programming Interface | Giao diện lập trình ứng dụng |
| **CORS** | Cross-Origin Resource Sharing | Cơ chế chia sẻ tài nguyên khác nguồn gốc của trình duyệt |
| **CSS** | Cascading Style Sheets | Ngôn ngữ định dạng phong cách và bố cục trang Web |
| **DBMS** | Database Management System | Hệ quản trị cơ sở dữ liệu |
| **DNS** | Domain Name System | Hệ thống phân giải tên miền trên mạng Internet |
| **DOM** | Document Object Model | Mô hình đối tượng tài liệu HTML dùng để thao tác bằng JS |
| **HTML** | HyperText Markup Language | Ngôn ngữ đánh dấu siêu văn bản |
| **HTTP / HTTPS** | HyperText Transfer Protocol (Secure) | Giao thức truyền tải siêu văn bản (bản mở rộng có mã hóa SSL/TLS) |
| **JSON** | JavaScript Object Notation | Định dạng trao đổi dữ liệu văn bản nhẹ, dễ đọc và phân tích |
| **NAT** | Network Address Translation | Kỹ thuật biên dịch địa chỉ mạng trên bộ định tuyến |
| **REST** | Representational State Transfer | Kiến trúc thiết kế dịch vụ Web phi trạng thái chuẩn hóa |
| **SSL / TLS** | Secure Sockets Layer / Transport Layer Security | Giao thức mật mã bảo vệ an toàn dữ liệu trên kênh truyền mạng |
| **UID / GID** | User Identifier / Group Identifier | Định danh người dùng và nhóm quyền trên hệ điều hành Linux |
| **URL / URI** | Uniform Resource Locator / Identifier | Chuỗi định vị / định danh tài nguyên thống nhất trên Web |
| **WSL2** | Windows Subsystem for Linux 2 | Hệ thống con thực thi nhân Linux thật trên hệ điều hành Windows |

---

## TỔNG QUAN KIẾN TRÚC HỆ THỐNG VÀ LỰA CHỌN CÔNG NGHỆ

### 1. Sơ đồ luồng yêu cầu tổng thể (System Request Lifecycle)

Hệ thống được thiết kế theo mô hình **Microservices đóng gói trong Container**, trong đó không một cổng dịch vụ nội bộ nào cần phải mở trực tiếp trên tường lửa bộ định tuyến gia đình. Toàn bộ lưu lượng truy cập từ Internet đi qua biên bảo mật của Cloudflare rồi tiến vào mạng nội bộ `webnet`:

```text
                       [ Trình duyệt người dùng (Client HTTPS) ]
                                           │
                                           ▼ (TLS 1.3 Encrypted)
                [ Mạng lưới biên Cloudflare (DNS + Auto SSL/TLS) ]
                                           │
                                           ▼ (Outbound Cloudflare Tunnel)
     ┌─────────────────────────────────────┴─────────────────────────────────────┐
     │                    Mạng cầu nối nội bộ Docker: webnet                     │
     │                                                                           │
     │   [ Container: cloudflared ] ──────────► [ Container: nginx (:80) ]       │
     │                                                 │            │            │
     │                     ┌───────────────────────────┘            └────────┐   │
     │                     ▼                                                 ▼   │
     │     Virtual Host 1: lab1.ngaymaiconang.id.vn         Virtual Host 2: lab2.ngaymaiconang.id.vn
     │     ├── GET /       ──► /usr/share/nginx/html/lab1   └── GET / ──► /usr/share/nginx/html/lab2
     │     └── GET /api/*  ──► Nginx Reverse Proxy                        (Giao diện Website 2 tĩnh)
     │                            │                                              │
     │                            ▼ (HTTP nội bộ cổng 1880)                      │
     │                 [ Container: nodered (:1880) ]       [ Container: phpmyadmin (:8081) ]
     │                 (http in -> function -> response)             │           │
     │                 Volume: ./nodered-data:/data                  ▼ (:3306)   │
     │                                                      [ Container: mariadb ]
     │                                                      Volume: ./mariadb-data
     └───────────────────────────────────────────────────────────────────────────┘
```

### 2. Phân tích lý do lựa chọn các giải pháp công nghệ

| Hạng mục kỹ thuật | Giải pháp truyền thống | Giải pháp lựa chọn trong dự án | Ưu điểm vượt trội đạt được |
| :--- | :--- | :--- | :--- |
| **Môi trường Linux OS** | Máy ảo toàn phần (VMware / VirtualBox) | **WSL2 Ubuntu** | Khởi động trong vài giây, cấp phát RAM động theo nhu cầu thực tế, chia sẻ tệp tin trực tiếp với Windows qua `/mnt/c/`. |
| **Triển khai dịch vụ** | Cài đặt rời rạc từng gói (`apt install nginx mysql php...`) | **Docker & Docker Compose** | Cô lập hoàn toàn môi trường từng dịch vụ, không xung đột thư viện, khởi chạy/gỡ bỏ toàn bộ 05 dịch vụ chỉ bằng 1 câu lệnh. |
| **Công khai ra Internet** | Mở cổng modem (NAT / Port Forwarding) + DDNS | **Cloudflare Tunnel (`cloudflared`)** | Vượt qua rào cản CGNAT của nhà mạng, giấu kín IP thật của máy chủ, có sẵn chứng chỉ HTTPS miễn phí mà không cần cấu hình Certbot phức tạp. |
| **Giao tiếp Frontend - API** | Mở cổng 1880 ra ngoài và bật CORS `*` | **Nginx Reverse Proxy (`/api/`)** | Đảm bảo nguyên tắc bảo mật tối đa: cổng 1880 chỉ dùng nội bộ, trình duyệt gọi cùng nguồn gốc (Same-Origin) nên không bao giờ gặp lỗi CORS hay Mixed Content. |

---

# BÀI TẬP 1: XÂY DỰNG HẠ TẦNG MÁY CHỦ VÀ TRIỂN KHAI ĐA TÊN MIỀN (MULTI-DOMAIN HOSTING)

## 1.1. Cơ sở lý thuyết về ảo hóa Linux, Container và Multi-domain Hosting

### 1.1.1. Kiến trúc ảo hóa nhẹ của WSL2
Khác với WSL1 chỉ là lớp biên dịch lời gọi hệ thống (System Call Translation), **WSL2** tích hợp một nhân Linux thực thụ (do Microsoft duy trì) chạy bên trong một máy ảo siêu nhẹ (Lightweight Utility VM) dựa trên nền tảng Hyper-V. Nhờ đó, WSL2 hỗ trợ đầy đủ các tính năng nhân Linux bắt buộc đối với Docker như **Namespaces** (cô lập không gian tên tiến trình, mạng, điểm gắn kết) và **Control Groups (`cgroups`)** (giới hạn tài nguyên CPU, bộ nhớ cho từng container).

### 1.1.2. Cơ chế Containerization với Docker và Docker Compose
Một **Docker Image** được cấu thành từ nhiều lớp hệ thống tệp chỉ đọc (Read-only Layers) xếp chồng lên nhau; khi khởi chạy thành **Container**, Docker chỉ gắn thêm một lớp ghi mỏng ở trên cùng, giúp 05 container khởi chạy gần như tức thời và tốn rất ít dung lượng đĩa. Đối với các dữ liệu cần tồn tại lâu dài (như luồng Node-RED hay bảng dữ liệu MariaDB), cơ chế **Bind Mount Volume** ánh xạ trực tiếp một thư mục trên máy chủ Linux vào bên trong container, đảm bảo dữ liệu không bị mất khi xóa hoặc khởi động lại container.

### 1.1.3. Cơ chế Name-based Virtual Hosting trên Nginx
Trong giao thức HTTP/1.1 trở lên, mỗi khi trình duyệt truy cập một địa chỉ Web (ví dụ `https://lab1.ngaymaiconang.id.vn`), trình duyệt luôn đính kèm trường tiêu đề `Host: lab1.ngaymaiconang.id.vn` bên trong gói tin HTTP Request. Khi nhiều tên miền cùng trỏ về một máy chủ Nginx duy nhất trên cổng `80`, Nginx sẽ đọc giá trị trường `Host` này, đối chiếu với danh sách chỉ thị `server_name` trong các tệp `/etc/nginx/conf.d/*.conf` để quyết định chính xác thư mục gốc (`root`) nào sẽ được dùng để phản hồi.

---

## 1.2. Thiết lập môi trường hệ điều hành Linux (WSL2 Ubuntu) và cài đặt Docker, Docker Compose

### Bước 1: Kích hoạt WSL2 và cài đặt Ubuntu
Mở **Windows PowerShell** dưới quyền Quản trị viên (Run as Administrator) và thực thi:

```powershell
# Cài đặt tự động tính năng Virtual Machine Platform, WSL2 và bản phân phối Ubuntu LTS
wsl --install -d Ubuntu

# Kiểm tra trạng thái hoạt động và xác nhận cột VERSION hiển thị số 2
wsl -l -v
```

### Bước 2: Cài đặt Docker Engine và Docker Compose v2 trên Ubuntu
Sau khi đăng nhập vào môi trường dòng lệnh Ubuntu với tài khoản người dùng `hieu`, thực hiện tuần tự quy trình cài đặt chuẩn từ kho lưu trữ chính thức của Docker:

```bash
# 1. Cập nhật chỉ mục gói và cài đặt các công cụ xác thực chứng chỉ HTTPS, GPG
sudo apt update
sudo apt install -y ca-certificates curl gnupg

# 2. Tạo thư mục lưu khóa và tải khóa GPG chính thức của Docker
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

# 3. Thêm kho lưu trữ ổn định (stable) của Docker vào danh sách nguồn APT
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# 4. Cài đặt Docker Engine, CLI, Containerd và plugin Docker Compose v2
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# 5. Khởi chạy tiến trình nền Docker Daemon và cấp quyền nhóm docker cho user hiện tại
sudo service docker start
sudo usermod -aG docker $USER
newgrp docker
```

**Giải thích ý nghĩa các thành phần cài đặt:**
- `docker-ce` & `docker-ce-cli`: Tiến trình nền quản lý container (Docker Daemon) và giao diện dòng lệnh `docker`.
- `containerd.io`: Runtime cấp thấp chịu trách nhiệm quản lý vòng đời thực thi của container.
- `docker-compose-plugin`: Tích hợp lệnh `docker compose` (v2, viết bằng Go) trực tiếp vào CLI của Docker thay cho công cụ `docker-compose` v1 cũ bằng Python.
- `sudo usermod -aG docker $USER`: Cho phép tài khoản `hieu` giao tiếp với socket `/var/run/docker.sock` mà không phải gõ `sudo` ở mọi câu lệnh.

### Bước 3: Khởi tạo thư mục dự án định danh và kiểm chứng môi trường
Thực hiện sao chép kho lưu trữ công khai mang tên định danh sinh viên `K235480106025_HoangDinhHieu_BT_LTWeb`, tạo bộ khung thư mục chuẩn và tệp `.gitignore`:

```bash
git clone https://github.com/HoangDinhHieu/K235480106025_HoangDinhHieu_BT_LTWeb.git
cd ~/K235480106025_HoangDinhHieu_BT_LTWeb
mkdir -p images nginx/conf.d www/lab1 www/lab2

cat << 'EOF' > .gitignore
.env
nodered-data/
mariadb-data/
EOF

# Xác nhận phiên bản Ubuntu, Docker, Docker Compose và cấu trúc thư mục khởi tạo
lsb_release -a && docker --version && docker compose version && ls -la
```

![Hình 1.1: Kiểm tra môi trường WSL Ubuntu, Docker, Docker Compose và cấu trúc thư mục](images/01-wsl-docker.png)
*Hình 1.1: Minh chứng khởi tạo cấu trúc thư mục dự án định danh và xác nhận phiên bản WSL2 Ubuntu, Docker Engine, Docker Compose hoạt động ổn định.*

---

## 1.3. Tổ chức cấu trúc dự án định danh và triển khai 05 dịch vụ Microservices

### 1.3.1. Sơ đồ cây thư mục dự án hoàn chỉnh

```text
K235480106025_HoangDinhHieu_BT_LTWeb/
├── .env                        # Tệp lưu khóa bí mật thực tế (được ẩn bởi .gitignore, không đẩy lên Git)
├── .env.example                # Tệp mẫu khai báo danh sách biến môi trường cần thiết
├── .gitignore                  # Quy tắc loại trừ tệp nhạy cảm và dữ liệu sinh ra lúc chạy
├── docker-compose.yml          # Tệp điều phối trung tâm 05 dịch vụ Microservices và mạng webnet
├── README.md                   # Báo cáo học thuật chi tiết toàn bộ quy trình thực hiện
├── images/                     # Lưu trữ 12 ảnh chụp màn hình Full-screen minh chứng từng bước
│   ├── 01-wsl-docker.png
│   ├── 02-docker-ps.png
│   ├── 03-cloudflare-tunnel.png
│   ├── 04-phpmyadmin.png
│   ├── 05-nginx-test.png
│   ├── 06-website1.png
│   ├── 07-website2.png
│   ├── 08-nodered-flow.png
│   ├── 09-nodered-function.png
│   ├── 10-nodered-curl.png
│   ├── 11-nginx-proxy-curl.png
│   └── 12-website1-api.png
├── nginx/
│   └── conf.d/
│       ├── lab1.conf           # Cấu hình Virtual Host cho Website 1 và Reverse Proxy /api/
│       └── lab2.conf           # Cấu hình Virtual Host cho Website 2 độc lập
├── nodered/
│   └── function-api-tacke.js   # Mã nguồn thuật toán xử lý dữ liệu trong node Function của Node-RED
└── www/
    ├── lab1/
    │   └── index.html          # Mã nguồn HTML/CSS/JS của Website 1 (tích hợp gọi API)
    └── lab2/
        └── index.html          # Mã nguồn HTML/CSS của Website 2
```

### 1.3.2. Tệp cấu hình điều phối `docker-compose.yml`

```yaml
services:
  nginx:
    image: nginx:alpine
    container_name: nginx
    restart: unless-stopped
    volumes:
      - ./nginx/conf.d:/etc/nginx/conf.d:ro
      - ./www:/usr/share/nginx/html:ro
    depends_on:
      - nodered
    networks:
      - webnet

  nodered:
    image: nodered/node-red:latest
    container_name: nodered
    restart: unless-stopped
    ports:
      - "1880:1880"
    volumes:
      - ./nodered-data:/data
    networks:
      - webnet

  mariadb:
    image: mariadb:latest
    container_name: mariadb
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD}
      MYSQL_DATABASE: ${MYSQL_DATABASE}
    volumes:
      - ./mariadb-data:/var/lib/mysql
    networks:
      - webnet

  phpmyadmin:
    image: phpmyadmin:latest
    container_name: phpmyadmin
    restart: unless-stopped
    ports:
      - "8081:80"
    environment:
      PMA_HOST: mariadb
    depends_on:
      - mariadb
    networks:
      - webnet

  cloudflared:
    image: cloudflare/cloudflared:latest
    container_name: cloudflared
    restart: unless-stopped
    command: tunnel run --token ${CF_TUNNEL_TOKEN}
    depends_on:
      - nginx
    networks:
      - webnet

networks:
  webnet:
    driver: bridge
```

### 1.3.3. Phân tích chuyên sâu các tham số kỹ thuật trong `docker-compose.yml`

| Thành phần cấu hình | Ý nghĩa kỹ thuật và lý do thiết kế |
| :--- | :--- |
| **`image: nginx:alpine`** | Sử dụng biến thể nhân Alpine Linux siêu gọn nhẹ (~40 MB thay vì ~180 MB), giảm thời gian tải image và thu hẹp bề mặt tấn công bảo mật. |
| **Cờ `:ro` (Read-Only Volume)** | Áp dụng tại `./nginx/conf.d:/etc/nginx/conf.d:ro` và `./www:/usr/share/nginx/html:ro` theo *Nguyên lý đặc quyền tối thiểu*: container Nginx chỉ có quyền đọc tệp cấu hình và trang tĩnh, không thể tự ý chỉnh sửa hay ghi đè mã nguồn. |
| **Bind Mount `./nodered-data` & `./mariadb-data`** | Đảm bảo tính bền vững dữ liệu (**Data Persistence**): toàn bộ luồng API trên Node-RED và dữ liệu bảng trên MariaDB được lưu trực tiếp xuống ổ cứng WSL2, không bị mất khi cập nhật image hay khi máy tính gặp sự cố mất điện. |
| **Mạng cầu nối `webnet` (`driver: bridge`)** | Kích hoạt máy chủ **Docker Embedded DNS (`127.0.0.11`)**, cho phép các container gọi nhau trực tiếp qua tên dịch vụ (`http://nginx:80`, `http://nodered:1880`, `PMA_HOST: mariadb`) thay vì phụ thuộc vào địa chỉ IP nội bộ dễ thay đổi. |
| **`depends_on`** | Kiểm soát thứ tự khởi chạy hợp lý: `mariadb` chạy trước `phpmyadmin`, `nodered` chạy trước `nginx`, và `nginx` sẵn sàng trước khi `cloudflared` mở đường hầm. |
| **`restart: unless-stopped`** | Cơ chế tự phục hồi (**Self-healing**): nếu một tiến trình gặp lỗi bất ngờ hoặc sau khi khởi động lại Docker Daemon, các container sẽ tự động được kích hoạt chạy lại. |
| **Biến môi trường `${...}` từ `.env`** | Tách biệt hoàn toàn dữ liệu cấu hình nhạy cảm (`MYSQL_ROOT_PASSWORD`, `CF_TUNNEL_TOKEN`) ra khỏi tệp mã nguồn `docker-compose.yml` theo chuẩn *12-Factor App*. |

### 1.3.4. Cấp quyền thư mục dữ liệu và khởi chạy đồng thời 05 dịch vụ

```bash
# Tạo mẫu biến môi trường công khai
cat << 'EOF' > .env.example
MYSQL_ROOT_PASSWORD=your_root_password
MYSQL_DATABASE=btl_web
CF_TUNNEL_TOKEN=your_cloudflare_tunnel_token
EOF

# Khởi tạo thư mục lưu trữ cho Node-RED với quyền UID:GID 1000:1000
mkdir -p nodered-data
sudo chown -R 1000:1000 nodered-data

# Khởi chạy đồng thời 05 dịch vụ ở chế độ nền (Detached mode) và kiểm tra trạng thái
docker compose up -d
docker compose ps
```

![Hình 1.2: Trạng thái 05 container đang hoạt động](images/02-docker-ps.png)
*Hình 1.2: Kiểm tra bằng lệnh `docker compose ps` xác nhận cả 05 dịch vụ (`nginx`, `nodered`, `mariadb`, `phpmyadmin`, `cloudflared`) đều khởi chạy thành công ở trạng thái `Up`.*

---

## 1.4. Công khai tên miền thật ra Internet qua Cloudflare Tunnel và kiểm chứng MariaDB/phpMyAdmin

### 1.4.1. Thiết lập Cloudflare Tunnel cho 02 tên miền phụ thực tế
1. Đăng ký tên miền thật `ngaymaiconang.id.vn` và chuyển quyền quản lý Nameserver về hệ thống Cloudflare DNS.
2. Truy cập bảng điều khiển **Cloudflare Zero Trust -> Networking -> Tunnels**, khởi tạo đường hầm mang tên `baitap1` (loại `cloudflared`), sao chép chuỗi khóa xác thực gán vào biến `CF_TUNNEL_TOKEN` trong tệp `.env`.
3. Trong mục **Published application routes**, thêm 02 bản ghi định tuyến tên miền phụ:
   - **Route 1:** Subdomain `lab1` — Domain `ngaymaiconang.id.vn` -> Service Type `HTTP` — URL `nginx:80`.
   - **Route 2:** Subdomain `lab2` — Domain `ngaymaiconang.id.vn` -> Service Type `HTTP` — URL `nginx:80`.
4. Cloudflare tự động khởi tạo bản ghi DNS `CNAME` ẩn IP gốc (Proxied) cho cả `lab1` và `lab2`, đồng thời kích hoạt chứng chỉ SSL/TLS cho phép truy cập qua giao thức an toàn `https://`.

![Hình 1.3: Cấu hình Cloudflare Tunnel trạng thái Healthy với 2 tên miền phụ](images/03-cloudflare-tunnel.png)
*Hình 1.3: Giao diện quản trị Cloudflare Zero Trust xác nhận Tunnel `baitap1` đạt trạng thái `Healthy` với 02 route công khai `lab1.ngaymaiconang.id.vn` và `lab2.ngaymaiconang.id.vn`.*

### 1.4.2. Kiểm chứng hoạt động liên thông giữa phpMyAdmin và MariaDB
Để chứng minh không chỉ Web Server mà cả cụm dịch vụ cơ sở dữ liệu (`mariadb` + `phpmyadmin`) trong `docker-compose.yml` đều vận hành thực chất, mở trình duyệt truy cập `http://localhost:8081` và đăng nhập với tài khoản `root` cùng mật khẩu trong `.env`:

![Hình 1.4: Giao diện phpMyAdmin kết nối thành công tới MariaDB](images/04-phpmyadmin.png)
*Hình 1.4: Đăng nhập thành công vào giao diện quản trị phpMyAdmin (`http://localhost:8081`), chứng minh kết nối nội bộ qua biến `PMA_HOST: mariadb` trên mạng `webnet` hoạt động hoàn hảo.*

---

## 1.5. Cấu hình Nginx Multi-domain Hosting và xây dựng giao diện 02 Website độc lập

### 1.5.1. Cấu hình 02 tệp Virtual Host riêng biệt trên Nginx

- **Tệp cấu hình `nginx/conf.d/lab1.conf` (Phục vụ Website 1):**
```nginx
server {
    listen 80;
    server_name lab1.ngaymaiconang.id.vn;
    root /usr/share/nginx/html/lab1;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

- **Tệp cấu hình `nginx/conf.d/lab2.conf` (Phục vụ Website 2):**
```nginx
server {
    listen 80;
    server_name lab2.ngaymaiconang.id.vn;
    root /usr/share/nginx/html/lab2;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

### 1.5.2. Mã nguồn HTML/CSS của 02 Website hiển thị thông tin định danh sinh viên

Cả hai website được lập trình bằng HTML5 và CSS3 Flexbox căn chính giữa màn hình (`justify-content: center; align-items: center; min-height: 100vh`), thể hiện rõ ràng tên Website để phân biệt cùng đầy đủ 04 thông tin định danh bắt buộc của sinh viên thực hiện:

- **Mã nguồn Website 1 giai đoạn Bài tập 1 (`www/lab1/index.html`):**
```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Website 1 - Hoàng Đình Hiếu</title>
  <style>
    body { margin: 0; min-height: 100vh; display: flex; justify-content: center; align-items: center; font-family: Arial, sans-serif; background: #f4f6f9; }
    .card { background: #fff; padding: 36px 48px; border-radius: 10px; border-top: 5px solid #2563eb; box-shadow: 0 4px 16px rgba(0,0,0,0.1); text-align: center; min-width: 360px; }
    h1 { margin: 0 0 8px 0; color: #2563eb; font-size: 30px; }
    .domain { color: #6b7280; font-size: 14px; margin-bottom: 22px; }
    .info { text-align: left; line-height: 1.9; font-size: 17px; color: #1f2937; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Website 1</h1>
    <div class="domain">lab1.ngaymaiconang.id.vn</div>
    <div class="info">
      <div><b>Họ và tên:</b> Hoàng Đình Hiếu</div>
      <div><b>MSSV:</b> K235480106025</div>
      <div><b>Lớp:</b> K59.KMT.K01</div>
      <div><b>Học phần:</b> Lập trình web</div>
    </div>
  </div>
</body>
</html>
```

- **Mã nguồn Website 2 (`www/lab2/index.html`):**
```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Website 2 - Hoàng Đình Hiếu</title>
  <style>
    body { margin: 0; min-height: 100vh; display: flex; justify-content: center; align-items: center; font-family: Arial, sans-serif; background: #f0fdf4; }
    .card { background: #fff; padding: 36px 48px; border-radius: 10px; border-top: 5px solid #16a34a; box-shadow: 0 4px 16px rgba(0,0,0,0.1); text-align: center; min-width: 360px; }
    h1 { margin: 0 0 8px 0; color: #16a34a; font-size: 30px; }
    .domain { color: #6b7280; font-size: 14px; margin-bottom: 22px; }
    .info { text-align: left; line-height: 1.9; font-size: 17px; color: #1f2937; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Website 2</h1>
    <div class="domain">lab2.ngaymaiconang.id.vn</div>
    <div class="info">
      <div><b>Họ và tên:</b> Hoàng Đình Hiếu</div>
      <div><b>MSSV:</b> K235480106025</div>
      <div><b>Lớp:</b> K59.KMT.K01</div>
      <div><b>Học phần:</b> Lập trình web</div>
    </div>
  </div>
</body>
</html>
```

### 1.5.3. Kiểm tra cú pháp Nginx và nghiệm thu vận hành thực tế trên trình duyệt

Thực thi kiểm tra cú pháp cấu hình bên trong container `nginx` trước khi phát tín hiệu nạp lại cấu hình:

```bash
docker compose exec nginx nginx -t && docker compose exec nginx nginx -s reload
```

![Hình 1.5: Kiểm tra cú pháp và reload cấu hình Nginx thành công](images/05-nginx-test.png)
*Hình 1.5: Kiểm tra cú pháp tệp cấu hình Nginx báo `syntax is ok`, `test is successful` và nạp lại tiến trình thành công.*

![Hình 1.6: Website 1 vận hành trên https://lab1.ngaymaiconang.id.vn](images/06-website1.png)
*Hình 1.6: Kết quả vận hành thực tế Website 1 trên trình duyệt qua tên miền thật `https://lab1.ngaymaiconang.id.vn`.*

![Hình 1.7: Website 2 vận hành độc lập trên https://lab2.ngaymaiconang.id.vn](images/07-website2.png)
*Hình 1.7: Kết quả vận hành độc lập Website 2 trên trình duyệt qua tên miền thật `https://lab2.ngaymaiconang.id.vn`.*

---

## 1.6. Tổng kết và bài học kinh nghiệm (Bài tập 1)

### 1.6.1. Phân tích chi tiết các lỗi kỹ thuật đã gặp và phương pháp khắc phục

1. **Sự cố 1 — Không kết nối được tới Docker Daemon sau khi khởi động lại máy hoặc WSL2:**
   - *Hiện tượng & Thông báo lỗi:* Khi mở cửa sổ Ubuntu và gõ lệnh `docker compose down` hoặc `docker compose up -d`, hệ thống trả về lỗi `failed to connect to the docker API at unix:///var/run/docker.sock; check if the path is correct and if the daemon is running: dial unix /var/run/docker.sock: connect: no such file or directory`.
   - *Nguyên nhân gốc rễ:* Trong môi trường ảo hóa WSL2, các tiến trình dịch vụ nền (daemon) không tự động kích hoạt sẵn khi Windows mới khởi động nếu chưa cấu hình quản lý tiến trình tự chạy. Khi tiến trình `dockerd` chưa chạy, tệp socket giao tiếp `/var/run/docker.sock` chưa được tạo ra.
   - *Phương pháp khắc phục:* Khởi chạy tường minh dịch vụ bằng lệnh `sudo service docker start`, đợi thông báo `[ OK ]` rồi mới thực thi các lệnh điều phối container.
   - *Bài học kinh nghiệm:* Luôn kiểm tra trạng thái hoạt động của dịch vụ nền (`service docker status` hoặc `docker info`) đầu tiên mỗi khi bắt đầu phiên làm việc trên máy chủ Linux.

2. **Sự cố 2 — Lỗi phân quyền thư mục bind-mount `./nodered-data` khiến container Node-RED gặp lỗi ghi dữ liệu:**
   - *Hiện tượng & Thông báo lỗi:* Container `nodered` tự khởi động lại liên tục hoặc Nginx trả về mã lỗi `HTTP 502 Bad Gateway`; kiểm tra nhật ký bằng `docker compose logs nodered` ghi nhận lỗi `Error: EACCES: permission denied, copyfile ... -> '/data/settings.js'`.
   - *Nguyên nhân gốc rễ:* Nếu chưa tạo trước thư mục `nodered-data`, Docker Daemon (chạy dưới quyền `root`) sẽ tự động tạo thư mục này trên host với chủ sở hữu `root:root` (UID `0`), trong khi ứng dụng Node-RED bên trong container được thiết kế bảo mật chạy dưới tài khoản `node-red` có UID `1000`, dẫn tới không có quyền ghi tệp cấu hình vào `/data`.
   - *Phương pháp khắc phục:* Tạo chủ động thư mục `mkdir -p nodered-data` và chuyển quyền sở hữu bằng lệnh `sudo chown -R 1000:1000 nodered-data` trước khi khởi chạy `docker compose up -d`.
   - *Bài học kinh nghiệm:* Khi gắn Bind Mount cho các container không chạy quyền root (như Node-RED, PostgreSQL, Grafana...), cần đối chiếu kỹ UID/GID mặc định của image để phân quyền thư mục host tương thích.

3. **Sự cố 3 — Lỗi xung đột tên định danh container (`Conflict. The container name is already in use`):**
   - *Hiện tượng & Thông báo lỗi:* Khi khởi tạo thư mục dự án mới và chạy `docker compose up -d`, Docker từ chối tạo mới vì các tên tĩnh `nginx`, `nodered`, `mariadb`, `phpmyadmin`, `cloudflared` đã tồn tại từ thư mục thực hành cũ.
   - *Phương pháp khắc phục:* Di chuyển về thư mục dự án cũ thực hiện `docker compose down` để giải phóng sạch container và mạng cũ trước khi khởi chạy dự án mới.
   - *Bài học kinh nghiệm:* Hiểu rõ phạm vi toàn cục của thuộc tính `container_name` trên cùng một Docker Host.

4. **Sự cố 4 — Không phân giải được tên miền nội bộ giữa `cloudflared` và `nginx`:**
   - *Nguyên nhân gốc rễ:* Mạng cầu nối mặc định (`default bridge`) của Docker không hỗ trợ phân giải DNS tự động bằng tên container; chỉ các mạng cầu nối do người dùng tự định nghĩa (User-defined bridge network) mới kích hoạt máy chủ DNS nội bộ.
   - *Phương pháp khắc phục:* Khai báo mạng riêng `webnet` trong `docker-compose.yml` và gắn tất cả 05 dịch vụ vào cùng mạng này.

5. **Sự cố 5 — Lỗi cú pháp dòng lệnh Linux khi đường dẫn tệp trên Windows chứa khoảng trắng và dấu ngoặc đơn:**
   - *Hiện tượng & Thông báo lỗi:* Các tệp ảnh chụp màn hình mặc định của Windows có tên dạng `Screenshot (15).png` làm trình thông dịch Bash báo lỗi `syntax error near unexpected token` nếu không bọc chuỗi.
   - *Phương pháp khắc phục:* Luôn đặt đường dẫn chứa khoảng trắng hoặc ký tự đặc biệt bên trong dấu ngoặc kép `"..."` và sử dụng lệnh tự động lấy ảnh mới nhất `cp "$(ls -t "/mnt/c/Users/ASUS/Pictures/Screenshots/"*.png | head -n 1)" images/...` để đảm bảo chính xác tuyệt đối.

6. **Sự cố 6 — Rủi ro lộ thông tin xác thực trên kho lưu trữ công khai GitHub:**
   - *Bài học phòng tránh:* Luôn tạo tệp `.gitignore` chặn `.env`, `nodered-data/`, `mariadb-data/` ngay từ bước khởi tạo dự án trước lần `git add .` đầu tiên, đồng thời sử dụng `git status` để rà soát danh sách tệp trước mỗi lần commit.

### 1.6.2. Tổng hợp kiến thức chuyên môn rút ra từ Bài tập 1
- Thành thạo kỹ năng thiết lập máy chủ Linux trên WSL2 và quản trị vòng đời đa container bằng **Docker Compose**.
- Hiểu bản chất kiến trúc mạng nội bộ giữa các Microservices (Docker Bridge Network & Internal DNS) cũng như cơ chế lưu trữ bền vững qua Volume.
- Làm chủ cấu hình **Nginx Virtual Host** để vận hành độc lập nhiều tên miền trên cùng một địa chỉ máy chủ và tích hợp an toàn với **Cloudflare Tunnel (HTTPS)**.

---

# BÀI TẬP 2: XÂY DỰNG VÀ TÍCH HỢP DỊCH VỤ API TRÊN NỀN TẢNG NODE-RED

## 2.1. Cơ sở lý thuyết về RESTful API, Node-RED, CORS, Mixed Content và Reverse Proxy

### 2.1.1. Kiến trúc RESTful API và mô hình lập trình hướng luồng trên Node-RED
**RESTful API** tổ chức các chức năng xử lý dữ liệu thành các điểm cuối tài nguyên (Resource Endpoints) xác định qua URI (ví dụ `/api/tacke`), giao tiếp phi trạng thái qua phương thức chuẩn HTTP (`GET` để truy vấn dữ liệu) và trả kết quả dưới định dạng chuẩn hóa **JSON**.

Trên nền tảng **Node-RED**, một luồng xử lý HTTP hoạt động theo cơ chế truyền đối tượng thông điệp `msg` qua từng mắt xích:
1. **Node `http in`:** Đóng vai trò điểm tiếp nhận yêu cầu HTTP từ phía Client, tự động tách các tham số trên thanh địa chỉ (`?q=...&sort=...`) đưa vào thuộc tính `msg.req.query`.
2. **Node `function`:** Môi trường thực thi mã JavaScript phía máy chủ (dựa trên Node.js), nơi lập trình viên cài đặt thuật toán xử lý dữ liệu và gán kết quả đầu ra vào `msg.payload` cùng tiêu đề phản hồi `msg.headers`.
3. **Node `http response`:** Tự động tuần tự hóa (serialize) đối tượng `msg.payload` thành chuỗi JSON và gửi phản hồi kèm mã trạng thái HTTP (`200 OK`) về cho Client.

### 2.1.2. Phân tích chuyên sâu rào cản bảo mật trình duyệt (CORS & Mixed Content) và giải pháp Nginx Reverse Proxy

Một Origin của trang Web được định nghĩa bởi bộ 3 thành phần: **`Giao thức (Scheme) + Tên miền (Host) + Cổng (Port)`**. Bảng dưới đây phân tích trực quan các tình huống khi Website 1 (`https://lab1.ngaymaiconang.id.vn`, tức cổng ngầm định `443`) thực hiện gọi API bằng JavaScript `fetch()`:

| Địa chỉ API gọi từ JavaScript | So sánh với `https://lab1.ngaymaiconang.id.vn` | Kết quả trên trình duyệt | Nguyên nhân kỹ thuật |
| :--- | :--- | :---: | :--- |
| `http://localhost:1880/api/tacke` | Khác giao thức (`http`), khác host, khác cổng (`1880`) | **Bị chặn** | Vi phạm đồng thời **Mixed Content** (HTTPS gọi HTTP) và **CORS** (khác Origin). |
| `http://lab1.ngaymaiconang.id.vn:1880/api/tacke` | Khác giao thức (`http`), khác cổng (`1880`) | **Bị chặn** | Vi phạm **Mixed Content** và phải mở cổng 1880 ra Internet gây rủi ro bảo mật. |
| **`/api/tacke`** *(tương đương `https://lab1.ngaymaiconang.id.vn/api/tacke`)* | **Trùng khớp cả giao thức `https`, tên miền và cổng `443`** | **Thành công 100%** | Yêu cầu **Same-Origin** hợp lệ; Nginx nhận `/api/` và chuyển tiếp ngầm sang `http://nodered:1880/api/` ở phía máy chủ. |

Như vậy, việc đặt **Nginx làm Reverse Proxy** không chỉ giúp ẩn hoàn toàn cổng `1880` của Node-RED khỏi Internet công cộng mà còn triệt tiêu tận gốc cả hai lỗi **CORS** và **Mixed Content** mà không cần cài đặt bất kỳ cấu hình nới lỏng bảo mật nào.

---

## 2.2. Thiết kế thuật toán xử lý dữ liệu và phát triển Backend API trên Node-RED

### 2.2.1. Sơ đồ khối thuật toán xử lý dữ liệu trong node `Xu ly DSSV`

```text
          [ Nhận HTTP GET /api/tacke kèm msg.req.query ]
                                 │
                                 ▼
      [ Đọc & chuẩn hóa tham số: keyword = q.trim().toLowerCase(), sort ]
                                 │
                                 ▼
   [ Giai đoạn 1 - Lọc (Filter): Giữ các SV có name chứa keyword (nếu có) ]
                                 │
                                 ▼
   [ Giai đoạn 2 - Phân hạng (Classify):
     money >= 500.000 -> "Vàng" | >= 250.000 -> "Bạc" | < 250.000 -> "Đồng" ]
                                 │
                                 ▼
   [ Giai đoạn 3 - Sắp xếp (Sort): Nếu sort == "desc" -> Sắp xếp giảm dần theo money ]
                                 │
                                 ▼
   [ Giai đoạn 4 - Thống kê (Aggregate):
     Tính tong_tien bằng reduce(); nếu dssv.length > 0 tính trung_binh (tránh chia 0) ]
                                 │
                                 ▼
   [ Gán Content-Type UTF-8 & đóng gói JSON { ok: 1, msg, tong_tien, trung_binh, dssv } ]
```

**Đánh giá độ phức tạp thuật toán:**
- Với danh sách gồm `n` sinh viên: bước lọc và phân hạng duyệt tuyến tính có độ phức tạp thời gian `O(n)`; bước tính tổng bằng `reduce()` có độ phức tạp `O(n)`; bước sắp xếp (khi bật `?sort=desc`) sử dụng thuật toán Timsort của động cơ V8 với độ phức tạp `O(n log n)`. Đặc biệt, biểu thức điều kiện `dssv.length > 0 ? Math.round(tongTien / dssv.length) : 0` xử lý an toàn trường hợp biên khi từ khóa tìm kiếm không khớp sinh viên nào (tránh phát sinh giá trị `NaN` do phép chia `0 / 0`).

### 2.2.2. Bảng đặc tả tham số của RESTful API `GET /api/tacke`

| Tên tham số | Vị trí | Kiểu dữ liệu | Bắt buộc | Mô tả chi tiết hành vi |
| :---: | :---: | :---: | :---: | :--- |
| *(Không truyền)* | Query | — | Không | Trả về toàn bộ danh sách sinh viên kèm hạng đóng góp, tổng tiền và mức trung bình. |
| `q` | Query | String | Không | Lọc các sinh viên có họ tên chứa chuỗi `q` (đã loại bỏ khoảng trắng thừa đầu/cuối và không phân biệt hoa thường). |
| `sort` | Query | String | Không | Nhận giá trị `desc` để sắp xếp danh sách sinh viên theo số tiền từ cao xuống thấp. |

### 2.2.3. Mã nguồn JavaScript hoàn chỉnh trong node `Xu ly DSSV` (`nodered/function-api-tacke.js`)

```javascript
const rawData = [
    { name: "Hoàng Đình Hiếu", money: 650000 },
    { name: "Nguyễn Minh Quân", money: 450000 },
    { name: "Trần Thị Lan Anh", money: 550000 },
    { name: "Lê Văn Hùng", money: 180000 },
    { name: "Phạm Thu Hà", money: 320000 }
];

// Đọc tham số tìm kiếm ?q= và sắp xếp ?sort=desc từ URL
const query = (msg.req && msg.req.query) ? msg.req.query : {};
const keyword = (query.q || "").trim().toLowerCase();
const sort = (query.sort || "").toLowerCase();

// 1. Lọc theo từ khóa và tự động phân hạng đóng góp
let dssv = rawData
    .filter(sv => !keyword || sv.name.toLowerCase().includes(keyword))
    .map(sv => ({
        name: sv.name,
        money: sv.money,
        rank: sv.money >= 500000 ? "Vàng" : (sv.money >= 250000 ? "Bạc" : "Đồng")
    }));

// 2. Sắp xếp giảm dần theo số tiền nếu có ?sort=desc
if (sort === "desc") {
    dssv.sort((a, b) => b.money - a.money);
}

// 3. Tính tổng tiền và trung bình (kiểm tra độ dài mảng để tránh chia cho 0)
const tongTien = dssv.reduce((sum, sv) => sum + sv.money, 0);
const trungBinh = dssv.length > 0 ? Math.round(tongTien / dssv.length) : 0;

msg.headers = { "Content-Type": "application/json; charset=utf-8" };
msg.payload = {
    ok: 1,
    msg: "thành công",
    tong_tien: tongTien,
    trung_binh: trungBinh,
    dssv: dssv
};
return msg;
```

### 2.2.4. Minh chứng cấu hình và kiểm thử cục bộ trên Node-RED

![Hình 2.1: Luồng xử lý RESTful API /api/tacke trên Node-RED](images/08-nodered-flow.png)
*Hình 2.1: Thiết kế và triển khai (Deploy) luồng 03 node `[get] /api/tacke` -> `Xu ly DSSV` -> `http (200)` trên Node-RED.*

![Hình 2.2: Mã nguồn thuật toán bên trong node Function Xu ly DSSV](images/09-nodered-function.png)
*Hình 2.2: Cài đặt trực tiếp mã nguồn thuật toán lọc, phân hạng và tính thống kê bên trong cửa sổ soạn thảo node `Xu ly DSSV`.*

Kiểm thử trực tiếp dịch vụ Node-RED ở mức cục bộ bằng công cụ `curl`:

```bash
curl http://localhost:1880/api/tacke
```

Định dạng dữ liệu JSON phản hồi thu được:

```json
{
  "ok": 1,
  "msg": "thành công",
  "tong_tien": 2150000,
  "trung_binh": 430000,
  "dssv": [
    { "name": "Hoàng Đình Hiếu", "money": 650000, "rank": "Vàng" },
    { "name": "Nguyễn Minh Quân", "money": 450000, "rank": "Bạc" },
    { "name": "Trần Thị Lan Anh", "money": 550000, "rank": "Vàng" },
    { "name": "Lê Văn Hùng", "money": 180000, "rank": "Đồng" },
    { "name": "Phạm Thu Hà", "money": 320000, "rank": "Bạc" }
  ]
}
```

![Hình 2.3: Kiểm thử API cục bộ trên localhost:1880 bằng lệnh curl](images/10-nodered-curl.png)
*Hình 2.3: Minh chứng kiểm thử cục bộ `curl http://localhost:1880/api/tacke` trả về chuỗi JSON chính xác.*

---

## 2.3. Định tuyến API qua Nginx Reverse Proxy trên tên miền thật

Cập nhật tệp cấu hình `nginx/conf.d/lab1.conf` để bổ sung khối định tuyến `location /api/` chuyển tiếp yêu cầu sang container `nodered`:

```nginx
server {
    listen 80;
    server_name lab1.ngaymaiconang.id.vn;
    root /usr/share/nginx/html/lab1;
    index index.html;

    location /api/ {
        proxy_pass http://nodered:1880/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        try_files $uri $uri/ =404;
    }
}
```

**Phân tích chi tiết vai trò từng chỉ thị trong khối `location /api/`:**
- `location /api/`: Bắt mọi URI có tiền tố bắt đầu bằng `/api/` (ví dụ `/api/tacke`, `/api/tacke?sort=desc`), có độ ưu tiên khớp tiền tố dài hơn so với `location /`.
- `proxy_pass http://nodered:1880/api/;`: Chuyển tiếp yêu cầu qua mạng nội bộ `webnet` tới container `nodered` cổng `1880`. Nhờ dấu gạch chéo cuối (`/api/`), phần đuôi `tacke` được ghép chính xác thành `http://nodered:1880/api/tacke`.
- `proxy_http_version 1.1;`: Đảm bảo chuẩn giao thức HTTP/1.1 giữa Nginx và Node.js Express (hỗ trợ kết nối liên tục và truyền tải chunked encoding).
- `proxy_set_header Host $host;`: Giữ nguyên tên miền gốc `lab1.ngaymaiconang.id.vn` thay vì bị ghi đè thành `nodered:1880`.
- `proxy_set_header X-Real-IP` & `X-Forwarded-For`: Chuyển tiếp địa chỉ IP thực của Client đi qua chuỗi Proxy.
- `proxy_set_header X-Forwarded-Proto $scheme;`: Báo cho Backend biết kết nối gốc phía ngoài sử dụng giao thức nào.

Thực hiện kiểm tra cú pháp, nạp lại cấu hình Nginx và gọi thử API qua tên miền thật HTTPS:

```bash
docker compose exec nginx nginx -t && docker compose exec nginx nginx -s reload && curl https://lab1.ngaymaiconang.id.vn/api/tacke
```

![Hình 2.4: Kiểm thử API qua Nginx Reverse Proxy trên tên miền thật HTTPS](images/11-nginx-proxy-curl.png)
*Hình 2.4: Minh chứng nạp lại cấu hình Nginx thành công và kiểm thử `curl https://lab1.ngaymaiconang.id.vn/api/tacke` trả về JSON qua Internet HTTPS.*

---

## 2.4. Lập trình tích hợp Frontend bằng JavaScript (Fetch API) và kiểm thử toàn diện

### 2.4.1. Mã nguồn hoàn chỉnh của Website 1 sau khi tích hợp API (`www/lab1/index.html`)

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Website 1 - Hoàng Đình Hiếu</title>
  <style>
    body { margin: 0; min-height: 100vh; display: flex; justify-content: center; align-items: center; font-family: Arial, sans-serif; background: #f4f6f9; padding: 20px; box-sizing: border-box; }
    .card { background: #fff; padding: 32px 40px; border-radius: 10px; border-top: 5px solid #2563eb; box-shadow: 0 4px 16px rgba(0,0,0,0.1); width: 100%; max-width: 620px; }
    h1 { margin: 0 0 6px 0; color: #2563eb; font-size: 28px; text-align: center; }
    .domain { color: #6b7280; font-size: 14px; text-align: center; margin-bottom: 18px; }
    .info { line-height: 1.8; font-size: 16px; color: #1f2937; background: #eff6ff; padding: 14px 18px; border-radius: 8px; margin-bottom: 20px; }
    .controls { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
    input, select { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 14px; }
    input { flex: 1; min-width: 150px; }
    button { background: #2563eb; color: #fff; border: none; padding: 9px 16px; border-radius: 6px; font-size: 14px; font-weight: bold; cursor: pointer; }
    button:hover { background: #1d4ed8; }
    #status { font-size: 14px; margin-bottom: 12px; color: #047857; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; font-size: 15px; }
    th, td { border: 1px solid #e2e8f0; padding: 9px 12px; text-align: left; }
    th { background: #dbeafe; color: #1e3a8a; }
    .summary { margin-top: 12px; font-size: 14px; color: #374151; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Website 1</h1>
    <div class="domain">lab1.ngaymaiconang.id.vn</div>

    <div class="info">
      <div><b>Họ và tên:</b> Hoàng Đình Hiếu</div>
      <div><b>MSSV:</b> K235480106025</div>
      <div><b>Lớp:</b> K59.KMT.K01</div>
      <div><b>Học phần:</b> Lập trình web</div>
    </div>

    <div class="controls">
      <input id="q" type="text" placeholder="Tìm tên sinh viên...">
      <select id="sort">
        <option value="">Mặc định</option>
        <option value="desc">Tiền giảm dần</option>
      </select>
      <button onclick="goiAPI()">Gọi API</button>
    </div>

    <div id="status"></div>

    <table>
      <thead>
        <tr>
          <th>STT</th>
          <th>Họ và tên</th>
          <th>Số tiền (VND)</th>
          <th>Xếp hạng</th>
        </tr>
      </thead>
      <tbody id="tbody">
        <tr><td colspan="4" style="text-align:center;color:#6b7280;">Nhấn nút "Gọi API" để tải dữ liệu từ Node-RED</td></tr>
      </tbody>
    </table>

    <div id="summary" class="summary"></div>
  </div>

  <script>
    async function goiAPI() {
      const q = document.getElementById('q').value.trim();
      const sort = document.getElementById('sort').value;
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (sort) params.set('sort', sort);
      const url = params.toString() ? `/api/tacke?${params}` : '/api/tacke';

      const statusEl = document.getElementById('status');
      statusEl.textContent = 'Đang gọi API...';

      try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.ok === 1) {
          statusEl.textContent = `Trạng thái: ${data.msg} (${url})`;
          document.getElementById('tbody').innerHTML = data.dssv.map((sv, i) => `
            <tr>
              <td>${i + 1}</td>
              <td>${sv.name}</td>
              <td>${sv.money.toLocaleString('vi-VN')} đ</td>
              <td><b>${sv.rank}</b></td>
            </tr>
          `).join('');
          document.getElementById('summary').innerHTML =
            `<span><b>Tổng tiền:</b> ${data.tong_tien.toLocaleString('vi-VN')} đ</span>` +
            `<span><b>Trung bình:</b> ${data.trung_binh.toLocaleString('vi-VN')} đ</span>`;
        }
      } catch (err) {
        statusEl.style.color = '#dc2626';
        statusEl.textContent = 'Lỗi gọi API: ' + err.message;
      }
    }
  </script>
</body>
</html>
```

**Giải thích cơ chế xử lý JavaScript ở tầng Frontend:**
- **`URLSearchParams`**: Tự động mã hóa an toàn các ký tự tiếng Việt hoặc khoảng trắng trong từ khóa tìm kiếm `q` (URL Encoding) khi ghép chuỗi truy vấn.
- **`async / await` kết hợp `fetch(url)`**: Gửi yêu cầu mạng bất đồng bộ mà không làm đơ luồng giao diện chính của trình duyệt.
- **`toLocaleString('vi-VN')`**: Định dạng chuẩn phân tách hàng nghìn theo quy ước tiền tệ Việt Nam (`650.000 đ`, `2.150.000 đ`).
- **Khối `try ... catch`**: Bắt gọn mọi ngoại lệ mất kết nối mạng hoặc lỗi phân tích JSON để thông báo rõ ràng trên giao diện người dùng.

### 2.4.2. Bảng kịch bản kiểm thử toàn diện (System Test Cases)

| Mã TC | Hạng mục kiểm thử | Thao tác / Đầu vào | Kết quả kỳ vọng | Kết quả thực tế |
| :---: | :--- | :--- | :--- | :---: |
| **TC01** | Kiểm thử Backend cục bộ | `curl http://localhost:1880/api/tacke` | Trả về JSON `ok: 1`, `tong_tien: 2150000`, `trung_binh: 430000`, mảng 5 SV kèm `rank`. | **Đạt** |
| **TC02** | Kiểm thử Reverse Proxy qua HTTPS | `curl https://lab1.ngaymaiconang.id.vn/api/tacke` | Đi qua Cloudflare Tunnel -> Nginx -> Node-RED và trả đúng JSON như TC01. | **Đạt** |
| **TC03** | Kiểm thử tích hợp Frontend & CORS | Mở `https://lab1.ngaymaiconang.id.vn`, bấm **Gọi API**, mở F12 DevTools. | Bảng hiển thị 5 dòng dữ liệu; tab Network ghi nhận `fetch` thành công, tab Console không có lỗi CORS/Mixed Content. | **Đạt** |
| **TC04** | Kiểm thử thuật toán sắp xếp | Chọn *Tiền giảm dần* (`sort=desc`), bấm **Gọi API**. | Danh sách hiển thị theo thứ tự giảm dần: 650.000 đ -> 550.000 đ -> 450.000 đ -> 320.000 đ -> 180.000 đ. | **Đạt** |
| **TC05** | Kiểm thử thuật toán tìm kiếm | Nhập `Hiếu` vào ô tìm kiếm (`q=Hiếu`), bấm **Gọi API**. | Trả về đúng 1 bản ghi `Hoàng Đình Hiếu`, `tong_tien: 650000`, `trung_binh: 650000`. | **Đạt** |
| **TC06** | Kiểm thử biên (từ khóa không khớp) | Nhập `XYZ123` vào ô tìm kiếm, bấm **Gọi API**. | Trả về mảng `dssv: []`, `tong_tien: 0`, `trung_binh: 0` (không gặp lỗi chia cho 0). | **Đạt** |

![Hình 2.5: Giao diện Website 1 gọi API thành công và hiển thị dữ liệu cùng tab Network không lỗi CORS](images/12-website1-api.png)
*Hình 2.5: Minh chứng Website 1 vận hành trên `https://lab1.ngaymaiconang.id.vn` gọi API `/api/tacke` thành công, hiển thị trực quan bảng danh sách sinh viên, tổng tiền, trung bình và xác nhận trên Chrome DevTools (Network & Console) không phát sinh lỗi bảo mật.*

---

## 2.5. Tổng kết và bài học kinh nghiệm (Bài tập 2)

### 2.5.1. Phân tích chi tiết các lỗi kỹ thuật đã gặp và phương pháp khắc phục

1. **Sự cố 1 — Lỗi `<pre>Cannot GET /api/tacke</pre>` khi gọi `curl` sau sự cố sập nguồn máy tính:**
   - *Hiện tượng & Thông báo lỗi:* Sau khi khởi động lại hệ thống do máy tính sập nguồn đột ngột, cả 05 container đều ở trạng thái `Up`, nhưng chạy `curl http://localhost:1880/api/tacke` lại nhận về mã HTML báo lỗi `Cannot GET /api/tacke`.
   - *Nguyên nhân gốc rễ:* Trong lúc đang mở cửa sổ chỉnh sửa luồng trên trình duyệt mà máy sập nguồn, thay đổi mới chưa được ghi nhận qua thao tác **Deploy** hoặc đường dẫn URL trong node `http in` bị dư ký tự khoảng trắng khiến bộ định tuyến Express của Node-RED không khớp được endpoint.
   - *Phương pháp khắc phục:* Mở lại giao diện Node-RED (`http://localhost:1880`), kiểm tra chuẩn hóa trường `URL` thành `/api/tacke` không dư khoảng trắng, thực hiện **Deploy / Restart Flows**, sau đó xác nhận lại bằng `curl` trước khi tích hợp lên Nginx.
   - *Bài học kinh nghiệm:* Luôn kiểm thử từng tầng độc lập từ dưới lên trên (**Unit/Component Testing**): kiểm tra Node-RED cổng `1880` chạy đúng trước, sau đó mới kiểm tra qua Nginx Reverse Proxy, và cuối cùng mới kiểm tra trên giao diện JavaScript.

2. **Sự cố 2 — Xung đột bảo mật CORS và Mixed Content khi giao diện HTTPS gọi API HTTP khác cổng:**
   - *Nguyên nhân gốc rễ:* Trình duyệt hiện đại áp dụng nghiêm ngặt chính sách *Same-Origin Policy* và chặn hoàn toàn các kết nối HTTP không mã hóa phát sinh từ trang HTTPS.
   - *Phương pháp khắc phục:* Thiết kế định tuyến tập trung qua Nginx Reverse Proxy (`location /api/`) và sử dụng đường dẫn tương đối `fetch('/api/tacke')` trong mã JavaScript để mọi yêu cầu luôn đi qua cùng một Origin `https://lab1.ngaymaiconang.id.vn`.

3. **Sự cố 3 — Lỗi lệch đường dẫn `404 Not Found` do dấu gạch chéo cuối (`trailing slash`) trong chỉ thị `proxy_pass`:**
   - *Phân tích kỹ thuật:* Trong Nginx, cách viết `proxy_pass http://nodered:1880;` và `proxy_pass http://nodered:1880/api/;` có hành vi xử lý chuỗi URI khác nhau. Việc viết tường minh `location /api/` đi đôi với `proxy_pass http://nodered:1880/api/;` đảm bảo tường minh và chính xác tuyệt đối đường dẫn chuyển tiếp tới Node-RED.

4. **Sự cố 4 — Lỗi hiển thị ký tự tiếng Việt có dấu trên công cụ kiểm thử dòng lệnh:**
   - *Phương pháp khắc phục:* Bổ sung tường minh tiêu đề `msg.headers = { "Content-Type": "application/json; charset=utf-8" }` trong node `function` để cả `curl` lẫn trình duyệt đều giải mã chính xác bảng mã Unicode UTF-8.

5. **Sự cố 5 — Hiện tượng mã trạng thái `304 Not Modified` trong tab Network của DevTools:**
   - *Phân tích học thuật:* Khi gọi lặp lại cùng một URL `/api/tacke` mà nội dung phản hồi không thay đổi, Express trong Node-RED đối chiếu thẻ `ETag` (`If-None-Match`) và trả về mã `304 Not Modified` giúp tiết kiệm băng thông mạng, trong khi hàm `fetch()` vẫn đọc được đầy đủ đối tượng JSON từ bộ nhớ đệm hợp lệ của trình duyệt.

### 2.5.2. Tổng hợp kiến thức chuyên môn rút ra từ Bài tập 2
- Nắm vững phương pháp thiết kế và xây dựng **RESTful API** nhanh chóng, trực quan trên nền tảng **Node-RED** kết hợp lập trình xử lý mảng nâng cao bằng JavaScript (`filter`, `map`, `sort`, `reduce`).
- Hiểu thấu đáo vai trò thực tiễn của **Nginx Reverse Proxy** trong việc bảo vệ dịch vụ nội bộ và giải quyết triệt để vấn đề **CORS / Mixed Content**.
- Thành thạo kỹ thuật lập trình giao diện bất đồng bộ bằng **Fetch API (`async/await`)**, thao tác DOM động và sử dụng công cụ **Browser DevTools (Network & Console)** để gỡ lỗi ứng dụng Web trên môi trường tên miền thực tế.

---

## PHỤ LỤC: TỔNG HỢP CÁC LỆNH QUẢN TRỊ VÀ VẬN HÀNH HỆ THỐNG

```bash
# 1. Khởi động dịch vụ Docker trên WSL2 và bật toàn bộ 05 container
sudo service docker start
cd ~/K235480106025_HoangDinhHieu_BT_LTWeb
docker compose up -d

# 2. Kiểm tra trạng thái và theo dõi nhật ký (logs) thời gian thực của từng dịch vụ
docker compose ps
docker compose logs -f nginx nodered cloudflared

# 3. Kiểm tra cú pháp cấu hình Nginx an toàn và tải lại không gián đoạn (Zero-downtime)
docker compose exec nginx nginx -t
docker compose exec nginx nginx -s reload

# 4. Kiểm thử nhanh API ở cả tầng nội bộ và tầng tên miền công khai HTTPS
curl http://localhost:1880/api/tacke
curl "https://lab1.ngaymaiconang.id.vn/api/tacke?sort=desc"

# 5. Dừng toàn bộ hệ thống khi bảo trì (dữ liệu trong nodered-data và mariadb-data vẫn giữ nguyên)
docker compose down
```

---

## KẾT LUẬN CHUNG VÀ HƯỚNG PHÁT TRIỂN

Bài tập lớn học phần **Lập trình web** đã hoàn thành trọn vẹn toàn bộ các mục tiêu và yêu cầu kỹ thuật đề ra: từ khâu thiết lập máy chủ ảo hóa Linux WSL2, điều phối đồng thời 05 dịch vụ Microservices bằng Docker Compose, vận hành độc lập 02 website định danh sinh viên qua 02 tên miền phụ thực tế trên Cloudflare Tunnel, cho đến việc tự thiết kế thuật toán xử lý dữ liệu RESTful API trên Node-RED, định tuyến bảo mật qua Nginx Reverse Proxy và tích hợp hiển thị động bằng JavaScript Fetch API. Toàn bộ quá trình thực hiện được ghi nhận trung thực từng bước qua lịch sử commit công khai trên GitHub và bộ 12 hình ảnh chụp toàn màn hình thực tế.

**Hướng phát triển tiếp theo của đề tài:**
1. **Tích hợp lưu trữ CSDL thực tế:** Kết nối trực tiếp luồng Node-RED vào dịch vụ **MariaDB** sẵn có trong `docker-compose.yml` (thông qua gói `node-red-node-mysql`) để mở rộng đầy đủ các phương thức **CRUD** (`GET`, `POST`, `PUT`, `DELETE`) quản lý danh sách sinh viên bền vững trong bảng SQL.
2. **Xác thực và phân quyền bảo mật:** Bổ sung cơ chế đăng nhập quản trị viên sử dụng **JWT (JSON Web Token)** trước khi cho phép thêm mới hoặc chỉnh sửa dữ liệu quỹ lớp.
3. **Giám sát và tự động hóa triển khai (CI/CD):** Tích hợp công cụ theo dõi trạng thái container và thiết lập GitHub Actions tự động kiểm tra cú pháp cấu hình mỗi khi cập nhật mã nguồn.

---

## TÀI LIỆU THAM KHẢO

1. Cloudflare Documentation (2026). *Cloudflare Zero Trust — Connect private networks and local services with Cloudflare Tunnel*, https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/, trích dẫn 03/12/2026.
2. Docker Documentation (2026). *Docker Engine, Volumes, Networking & Docker Compose Specification*, https://docs.docker.com/compose/, trích dẫn 03/12/2026.
3. Microsoft Learn (2026). *Windows Subsystem for Linux Documentation (WSL2 Architecture)*, https://learn.microsoft.com/en-us/windows/wsl/, trích dẫn 03/12/2026.
4. Mozilla Developer Network — MDN Web Docs (2026). *Using the Fetch API, Same-Origin Policy & Cross-Origin Resource Sharing (CORS)*, https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API, trích dẫn 03/12/2026.
5. NGINX Official Documentation (2026). *Server Names, Virtual Hosting & NGINX Reverse Proxy Guide*, https://nginx.org/en/docs/http/ngx_http_proxy_module.html, trích dẫn 03/12/2026.
6. OpenJS Foundation — Node-RED Documentation (2026). *Creating HTTP Endpoints & Writing Functions in Node-RED*, https://nodered.org/docs/user-guide/writing-functions, trích dẫn 03/12/2026.
