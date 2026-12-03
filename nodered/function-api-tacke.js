const rawData = [
    { name: "Hoàng Đình Hiếu", money: 650000 },
    { name: "Nguyễn Minh Quân", money: 450000 },
    { name: "Trần Thị Lan Anh", money: 550000 },
    { name: "Lê Văn Hùng", money: 180000 },
    { name: "Phạm Thu Hà", money: 320000 }
];

const query = (msg.req && msg.req.query) ? msg.req.query : {};
const keyword = (query.q || "").trim().toLowerCase();
const sort = (query.sort || "").toLowerCase();

let dssv = rawData
    .filter(sv => !keyword || sv.name.toLowerCase().includes(keyword))
    .map(sv => ({
        name: sv.name,
        money: sv.money,
        rank: sv.money >= 500000 ? "Vàng" : (sv.money >= 250000 ? "Bạc" : "Đồng")
    }));

if (sort === "desc") {
    dssv.sort((a, b) => b.money - a.money);
}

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
