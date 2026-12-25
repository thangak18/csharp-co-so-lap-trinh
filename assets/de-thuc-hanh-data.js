// Câu 1 là mã giả. Các câu còn lại là thân Main, trừ hàm riêng của câu 7.
export const deThi = [
  {
    ten: "Bán hàng và tồn kho",
    cau: [
      ["Tìm giá nhỏ nhất", "Cho n ≥ 1 và n giá nguyên. Viết mã giả tìm giá nhỏ nhất và vị trí xuất hiện đầu tiên, đánh số từ 1.", "4 35 20 28 20", "20 2", `Đọc n và giá đầu tiên; đặt min ← giá đầu, vị trí ← 1.
Với i từ 2 đến n:
    Đọc giá. Nếu giá < min thì gán min ← giá và vị trí ← i.
In min và vị trí.`],
      ["Đổi giá theo đơn vị bán", "Đọc khối lượng nguyên g tính bằng gam và đơn giá p tính theo kg. Tính số tiền bán theo khối lượng thực tế, làm tròn lên đến đồng nếu chia không hết.", "375 25555", "9584", `long tich = (long)a[0] * a[1];
Console.WriteLine((tich + 999) / 1000);`],
      ["Chiết khấu theo số lượng", "Đọc số món q và đơn giá p. Từ 10 món giảm 10%; từ 5 đến 9 món giảm 5%; dưới 5 món không giảm. Đơn giá là bội của 100. In số tiền phải trả.", "10 12000", "108000", `int q = a[0];
int giam = q >= 10 ? 10 : q >= 5 ? 5 : 0;
Console.WriteLine((long)q * a[1] * (100 - giam) / 100);`],
      ["Đóng gói", "Đọc số sản phẩm n và sức chứa k ≥ 1 của một hộp. In số hộp đầy, số món dư và tổng số hộp cần dùng.", "23 6", "3 5 4", `int day = a[0] / a[1], du = a[0] % a[1];
Console.WriteLine($"{day} {du} {day + (du > 0 ? 1 : 0)}");`],
      ["Bảng nhân", "Đọc k từ 1 đến 20. In 10 tích k × 1 đến k × 10, mỗi tích một dòng.", "3", "3\n6\n9\n12\n15\n18\n21\n24\n27\n30", `for (int i = 1; i <= 10; i++)
    Console.WriteLine(a[0] * i);`],
      ["Số lượng theo chữ số", "Đọc một số nguyên dương. Dùng vòng lặp và phép chia nguyên để đếm chữ số chẵn, kể cả chữ số 0.", "50248", "4", `int dem = 0;
for (int n = a[0]; n > 0; n /= 10)
    if (n % 10 % 2 == 0) dem++;
Console.WriteLine(dem);`],
      ["Sắp hàng theo số lượng tồn", "Viết hàm sắp xếp mảng tồn kho giảm dần bằng sắp xếp chọn. Không gọi hàm sắp xếp có sẵn. In mảng sau khi sắp.", "8 10 0 14 9", "14 10 9 8 0", `SapGiam(a);
Console.WriteLine(string.Join(" ", a));`, `static void SapGiam(int[] a)
{
    for (int i = 0; i < a.Length - 1; i++)
    {
        int lonNhat = i;
        for (int j = i + 1; j < a.Length; j++)
            if (a[j] > a[lonNhat]) lonNhat = j;
        int tam = a[i];
        a[i] = a[lonNhat];
        a[lonNhat] = tam;
    }
}`],
      ["Đếm dấu gạch trong mã hàng", "Đọc chuỗi s. In số dấu gạch nối - và số chữ số ASCII 0–9 theo thứ tự đó.", "SP-20-A3", "2 3", `int gach = 0, so = 0;
foreach (char c in s)
{
    if (c == '-') gach++;
    else if (c >= '0' && c <= '9') so++;
}
Console.WriteLine($"{gach} {so}");`],
      ["Lọc hàng hết kho", "Đọc mỗi dòng dạng mã;số lượng. Ghi mã các mặt hàng có số lượng bằng 0.", "SP01;4\nSP02;0\nSP03;0", "SP02\nSP03", `foreach (string dong in File.ReadLines("dulieu.txt"))
{
    string[] cot = dong.Split(';');
    if (int.Parse(cot[1]) == 0) ghi.WriteLine(cot[0]);
}`]
    ]
  },
  {
    ten: "Nhà xe và vận chuyển",
    cau: [
      ["Xếp lịch hai chuyến", "Đọc bốn mốc phút b₁, k₁, b₂, k₂ là giờ bắt đầu và kết thúc của hai chuyến trong ngày. Mỗi chuyến có giờ bắt đầu nhỏ hơn giờ kết thúc. Viết mã giả in TRUNG nếu hai chuyến cùng diễn ra trong một khoảng thời gian dương, ngược lại in RIENG. Hai chuyến chỉ chạm mốc được xem là riêng.", "480 540 540 600", "RIENG", `Đọc b₁, k₁, b₂, k₂.
Nếu b₁ < k₂ và b₂ < k₁ thì in TRUNG.
Ngược lại in RIENG.`],
      ["Thời điểm xe đến", "Đọc giờ h (0–23), phút m (0–59) lúc khởi hành và số phút chạy d ≥ 0. In số ngày đã qua, giờ và phút đến nơi theo đồng hồ 24 giờ.", "23 45 92", "1 1 17", `int tongPhut = a[0] * 60 + a[1] + a[2];
int ngay = tongPhut / 1440;
int trongNgay = tongPhut % 1440;
Console.WriteLine($"{ngay} {trongNgay / 60} {trongNgay % 60}");`],
      ["Phí gửi xe", "Đọc số giờ nguyên h ≥ 1. Giờ đầu 8.000 đồng, mỗi giờ tiếp theo 4.000 đồng, tối đa 40.000 đồng. In phí.", "11", "40000", `long phi = 8000 + 4000L * (a[0] - 1);
Console.WriteLine(Math.Min(phi, 40000));`],
      ["Đủ tải hay không", "Đọc tải trọng tối đa và khối lượng của hai kiện hàng. In DU nếu chở được cả hai; nếu vượt tải in khối lượng vượt.", "100 55 52", "7", `long vuot = (long)a[1] + a[2] - a[0];
if (vuot > 0) Console.WriteLine(vuot);
else Console.WriteLine("DU");`],
      ["Chuyến thứ mấy đạt chỉ tiêu", "Đọc số lượt khách chuyến đầu p ≥ 1 và chỉ tiêu k ≥ 1. Mỗi chuyến tiếp theo có gấp đôi lượt khách của chuyến trước. In số chuyến tối thiểu để tổng lượt khách đạt ít nhất k và in tổng đó.", "3 20", "3 21", `long luot = a[0], tong = 0;
int chuyen = 0;
while (tong < a[1])
{
    tong += luot;
    luot *= 2;
    chuyen++;
}
Console.WriteLine($"{chuyen} {tong}");`],
      ["Vạch hướng dẫn", "Đọc chiều cao h từ 1 đến 20. Hàng i (tính từ 1) gồm i ký tự; hàng lẻ dùng +, hàng chẵn dùng -.", "4", "+\n--\n+++\n----", `for (int i = 1; i <= a[0]; i++)
{
    for (int j = 0; j < i; j++)
        Console.Write(i % 2 == 0 ? '-' : '+');
    Console.WriteLine();
}`],
      ["Dồn ghế trống về cuối", "Viết hàm dồn các phần tử 0 về cuối mảng. Các phần tử khác 0 giữ nguyên thứ tự tương đối. Sửa trực tiếp trên mảng rồi in cả mảng.", "0 8 0 2 5 0", "8 2 5 0 0 0", `DonSoKhong(a);
Console.WriteLine(string.Join(" ", a));`, `static void DonSoKhong(int[] a)
{
    int viTriGhi = 0;
    foreach (int x in a)
        if (x != 0) a[viTriGhi++] = x;
    while (viTriGhi < a.Length)
        a[viTriGhi++] = 0;
}`],
      ["Chuẩn hóa biển số", "Đọc một dòng. Bỏ các dấu cách và dấu chấm, đổi chữ cái thành chữ hoa theo ToUpperInvariant, giữ các ký tự khác.", "59 a1.123.45", "59A112345", `foreach (char c in s)
    if (c != ' ' && c != '.')
        Console.Write(char.ToUpperInvariant(c));
Console.WriteLine();`],
      ["Đảo thứ tự điểm dừng", "Tệp nguồn có một tên điểm dừng không rỗng mỗi dòng, theo chiều đi. Ghi tên các điểm dừng theo chiều về bằng cách đảo thứ tự toàn bộ các dòng.", "Bến A\nGa B\nBến C", "Bến C\nGa B\nBến A", `string[] diemDung = File.ReadAllLines("dulieu.txt");
for (int i = diemDung.Length - 1; i >= 0; i--)
    ghi.WriteLine(diemDung[i]);`]
    ]
  },
  {
    ten: "Điểm số và kết quả học tập",
    cau: [
      ["Số điểm cần sửa", "Cho n điểm nguyên. Viết mã giả đếm số điểm nằm ngoài đoạn 0–10 và in chỉ số 1-based của điểm sai đầu tiên. Nếu mọi điểm hợp lệ, chỉ số in là -1.", "5 6 12 -1 0 10", "2 2", `Đọc n, đặt đếm ← 0 và vị trí đầu ← -1.
Với i từ 1 đến n, đọc điểm x.
    Nếu x < 0 hoặc x > 10:
        Tăng đếm. Nếu vị trí đầu = -1 thì gán vị trí đầu ← i.
In đếm và vị trí đầu.`],
      ["Điểm có trọng số", "Đọc điểm nguyên giữa kỳ và cuối kỳ (0–10). Tính điểm theo tỷ lệ 40% và 60%. In đúng hai chữ số thập phân.", "7 8", "7.60", `decimal diem = 0.4m * a[0] + 0.6m * a[1];
Console.WriteLine(diem.ToString("F2", CultureInfo.InvariantCulture));`],
      ["Xếp loại", "Đọc x là điểm nguyên 0–10. In Gioi nếu x ≥ 8, Kha nếu 6 ≤ x < 8, Dat nếu 5 ≤ x < 6, còn lại in Chua dat.", "6", "Kha", `int x = a[0];
if (x >= 8) Console.WriteLine("Gioi");
else if (x >= 6) Console.WriteLine("Kha");
else if (x >= 5) Console.WriteLine("Dat");
else Console.WriteLine("Chua dat");`],
      ["Điểm thi cần đạt", "Đọc điểm giữa kỳ m và điểm mục tiêu t, đều nguyên 0–10. Điểm cuối kỳ nguyên từ 0 đến 10. Với trọng số 40% và 60%, in điểm cuối kỳ nhỏ nhất để đạt mục tiêu, hoặc -1 nếu không thể.", "4 7", "9", `int can = 10 * a[1] - 4 * a[0];
if (can <= 0) Console.WriteLine(0);
else if (can > 60) Console.WriteLine(-1);
else Console.WriteLine((can + 5) / 6);`],
      ["Mức điểm cải thiện cao nhất", "Đọc dãy điểm các lần thi theo thời gian, mỗi điểm từ 0 đến 10. Duyệt dãy bằng vòng lặp. In độ dài chuỗi lần thi tăng điểm nghiêm ngặt dài nhất và chỉ số 1-based bắt đầu chuỗi đó. Nếu bằng nhau, chọn chuỗi sớm nhất.", "8 6 7 8 8 9 10", "3 2", `int daiNhat = 1, batDauTotNhat = 0;
int doDai = 1, batDau = 0;
for (int i = 1; i < a.Length; i++)
{
    if (a[i] > a[i - 1]) doDai++;
    else { doDai = 1; batDau = i; }
    if (doDai > daiNhat)
    {
        daiNhat = doDai;
        batDauTotNhat = batDau;
    }
}
Console.WriteLine($"{daiNhat} {batDauTotNhat + 1}");`],
      ["Đếm số hoàn thành", "Đọc n và đếm số bội của 3 hoặc của 5 trong đoạn 1 đến n. Một số chia hết cho cả hai chỉ đếm một lần.", "15", "7", `int dem = 0;
for (int i = 1; i <= a[0]; i++)
    if (i % 3 == 0 || i % 5 == 0) dem++;
Console.WriteLine(dem);`],
      ["Điểm lớn thứ hai phân biệt", "Viết hàm tìm giá trị lớn thứ hai khác giá trị lớn nhất. Dãy điểm 0–10; trả -1 nếu không có.", "9 8 9 6 8", "8", `Console.WriteLine(Nhi(a));`, `static int Nhi(int[] a)
{
    int nhat = -1, nhi = -1;
    foreach (int diem in a)
    {
        if (diem > nhat) { nhi = nhat; nhat = diem; }
        else if (diem < nhat && diem > nhi) nhi = diem;
    }
    return nhi;
}`],
      ["Tên rút gọn", "Đọc họ tên gồm các từ cách nhau bởi một hay nhiều dấu cách. In chữ cái đầu viết hoa của từng từ, liền nhau. Dòng trắng cho dòng trống.", "  nguyễn   văn an ", "NVA", `string[] tu = s.Split(' ', StringSplitOptions.RemoveEmptyEntries);
foreach (string t in tu) Console.Write(char.ToUpperInvariant(t[0]));
Console.WriteLine();`],
      ["Bảng phân bố điểm nguyên", "Tệp nguồn có mỗi dòng một điểm nguyên từ 0 đến 10. Ghi đúng 11 dòng điểm;số lần xuất hiện theo thứ tự điểm tăng dần, gồm cả điểm có tần suất 0.", "2\n2\n8\n10", "0;0\n1;0\n2;2\n3;0\n4;0\n5;0\n6;0\n7;0\n8;1\n9;0\n10;1", `int[] tanSuat = new int[11];
foreach (string dong in File.ReadLines("dulieu.txt"))
    tanSuat[int.Parse(dong)]++;
for (int diem = 0; diem < tanSuat.Length; diem++)
    ghi.WriteLine($"{diem};{tanSuat[diem]}");`]
    ]
  },
  {
    ten: "Thư viện và mượn sách",
    cau: [
      ["Thêm mã vào danh sách đã sắp", "Đọc n, n mã nguyên đã sắp không giảm và một mã x. Viết mã giả chèn x vào sau các mã bằng x và in dãy mới theo thứ tự không giảm.", "5 2 4 4 7 9 4", "2 4 4 4 7 9", `Đọc n, dãy mã a và x. Dành chỗ cho n + 1 phần tử.
Tìm vị trí p đầu tiên có a[p] > x; nếu không có, chọn p ← n.
Duyệt i từ n xuống p + 1, gán a[i] ← a[i - 1] (chỉ số từ 0).
Gán a[p] ← x, in n + 1 phần tử.`],
      ["Tỷ lệ lấp đầy kệ", "Đọc số ngăn kệ k ≥ 1, số sách tối đa mỗi ngăn s ≥ 1 và số sách hiện tại n với 0 ≤ n ≤ k × s. In số chỗ trống và phần trăm lấp đầy đúng một chữ số thập phân.", "5 12 42", "18 70.0", `long sucChua = (long)a[0] * a[1];
decimal tyLe = 100m * a[2] / sucChua;
Console.WriteLine($"{sucChua - a[2]} {tyLe.ToString("F1", CultureInfo.InvariantCulture)}");`],
      ["Phí quá hạn", "Đọc số ngày trễ d. Tối đa 2 ngày đầu được miễn phí, các ngày tiếp theo 3.000 đồng mỗi ngày. In phí phạt.", "5", "9000", `Console.WriteLine(3000L * Math.Max(0, a[0] - 2));`],
      ["Hạn mức mượn", "Đọc loại thẻ t (1 = thường, 2 = mở rộng), số sách đang giữ và số muốn mượn. Hạn mức tương ứng 3 và 6 cuốn. In DUOC hoặc KHONG.", "2 4 2", "DUOC", `int gioiHan = a[0] == 1 ? 3 : 6;
Console.WriteLine((long)a[1] + a[2] <= gioiHan ? "DUOC" : "KHONG");`],
      ["Mã có hai chữ số giống nhau", "Đọc hai số L, R với 10 ≤ L ≤ R ≤ 99. In mỗi số trong đoạn có hàng chục bằng hàng đơn vị trên một dòng.", "17 37", "22\n33", `for (int i = a[0]; i <= a[1]; i++)
    if (i / 10 == i % 10) Console.WriteLine(i);`],
      ["Ước chung của hai mã", "Đọc hai mã nguyên dương không vượt 10.000. Dùng vòng lặp Euclid để in ước chung lớn nhất của hai mã.", "84 30", "6", `int x = a[0], y = a[1];
while (y != 0)
{
    int du = x % y;
    x = y;
    y = du;
}
Console.WriteLine(x);`],
      ["Chuỗi ngày mượn liên tục", "Dãy a gồm số lượt mượn mỗi ngày. Viết hàm trả độ dài đoạn liên tiếp dài nhất có a[i] > 0.", "1 2 0 4 1 2 0", "3", `Console.WriteLine(LienTiep(a));`, `static int LienTiep(int[] a)
{
    int daiNhat = 0, hienTai = 0;
    foreach (int x in a)
    {
        hienTai = x > 0 ? hienTai + 1 : 0;
        if (hienTai > daiNhat) daiNhat = hienTai;
    }
    return daiNhat;
}`],
      ["Tên sách không thừa khoảng trắng", "Đọc tên sách. Bỏ dấu cách ở hai đầu và gộp mỗi nhóm dấu cách bên trong thành một dấu cách.", "  Lập   trình   C# ", "Lập trình C#", `string[] tu = s.Split(' ', StringSplitOptions.RemoveEmptyEntries);
Console.WriteLine(string.Join(" ", tu));`],
      ["Lượt mượn theo mã sách", "Mỗi dòng của tệp là một mã sách nguyên từ 1 đến 100. Ghi mã;số lượt cho các mã xuất hiện. Giữ thứ tự mã xuất hiện lần đầu trong tệp.", "8\n2\n8\n5\n2", "8;2\n2;2\n5;1", `int[] tanSuat = new int[101], thuTu = new int[100];
int soMa = 0;
foreach (string dong in File.ReadLines("dulieu.txt"))
{
    int ma = int.Parse(dong);
    if (tanSuat[ma] == 0) thuTu[soMa++] = ma;
    tanSuat[ma]++;
}
for (int i = 0; i < soMa; i++)
{
    int ma = thuTu[i];
    ghi.WriteLine($"{ma};{tanSuat[ma]}");
}`]
    ]
  },
  {
    ten: "Hóa đơn nước và điện",
    cau: [
      ["Tách số công tơ", "Đọc số nguyên dương n. Viết mã giả in các chữ số theo thứ tự từ phải qua trái, cách nhau bằng một dấu cách. Giữ các chữ số 0.", "1020", "0 2 0 1", `Tạo danh sách kết quả rỗng.
Trong khi n > 0:
    Thêm n mod 10 vào kết quả.
    Gán n ← n div 10.
In danh sách, cách nhau bằng dấu cách.`],
      ["Đổi thể tích", "Đọc chỉ số nước cũ và mới với đơn vị lít; chỉ số mới không nhỏ hơn chỉ số cũ. In thể tích tiêu thụ dưới dạng hai số nguyên: số mét khối trọn và số lít dư. Một mét khối bằng 1.000 lít.", "12000 15750", "3 750", `int lit = a[1] - a[0];
Console.WriteLine($"{lit / 1000} {lit % 1000}");`],
      ["Giá lũy tiến hai bậc", "Đọc mức tiêu thụ n. 10 đơn vị đầu giá 6.000 đồng mỗi đơn vị, phần vượt giá 8.000 đồng. In số tiền.", "13", "84000", `long tien = 6000L * Math.Min(a[0], 10) + 8000L * Math.Max(0, a[0] - 10);
Console.WriteLine(tien);`],
      ["Cảnh báo tăng tiêu thụ", "Đọc mức dùng tháng trước p và tháng này q. In CANH BAO nếu q lớn hơn p ít nhất 20 đơn vị, còn lại in BINH THUONG.", "35 55", "CANH BAO", `Console.WriteLine((long)a[1] - a[0] >= 20 ? "CANH BAO" : "BINH THUONG");`],
      ["Tổng bình phương", "Đọc n. Dùng vòng lặp tính 1² + 2² + … + n².", "4", "30", `long tong = 0;
for (int i = 1; i <= a[0]; i++) tong += (long)i * i;
Console.WriteLine(tong);`],
      ["Chu kỳ số đo trở lại mức đầu", "Cho dãy mức tiêu thụ. Dùng vòng lặp tìm lần đầu một tháng sau tháng 1 có mức bằng tháng 1. In số tháng đã trôi qua tính từ tháng 1, hoặc -1 nếu không gặp lại.", "24 20 23 24 22", "3", `int ky = -1;
for (int i = 1; i < a.Length; i++)
{
    if (a[i] != a[0]) continue;
    ky = i;
    break;
}
Console.WriteLine(ky);`],
      ["Tháng tăng mạnh nhất", "Cho dãy mức tiêu thụ ít nhất hai tháng. Viết hàm trả tháng đầu tiên có chênh lệch so với tháng trước lớn nhất, đánh số từ 1. Nếu không tháng nào tăng, trả -1.", "20 23 30 37 36", "3", `Console.WriteLine(ThangTang(a));`, `static int ThangTang(int[] a)
{
    int thang = -1;
    long max = 0;
    for (int i = 1; i < a.Length; i++)
    {
        long tang = (long)a[i] - a[i - 1];
        if (tang > max) { max = tang; thang = i + 1; }
    }
    return thang;
}`],
      ["Rút số từ mã đồng hồ", "Đọc mã đồng hồ. In các chữ số ASCII theo đúng thứ tự xuất hiện. In - nếu chuỗi không có chữ số.", "AB-10XC3", "103", `bool coSo = false;
foreach (char c in s)
{
    if (c < '0' || c > '9') continue;
    Console.Write(c);
    coSo = true;
}
Console.WriteLine(coSo ? "" : "-");`],
      ["Ghép hai kỳ ghi chỉ số", "Tệp có số chỉ số chẵn; mỗi dòng là một chỉ số nguyên. Mỗi cặp dòng liên tiếp lần lượt là chỉ số cũ và mới của một hộ. Ghi mức tiêu thụ mới trừ cũ trên một dòng cho từng hộ.", "18\n29\n50\n50\n12\n21", "11\n0\n9", `using var doc = new StreamReader("dulieu.txt");
string cu;
while ((cu = doc.ReadLine()) != null)
{
    string moi = doc.ReadLine();
    ghi.WriteLine(int.Parse(moi) - int.Parse(cu));
}`]
    ]
  },
  {
    ten: "Đặt phòng khách sạn",
    cau: [
      ["Kiểm tra mã phòng trùng", "Cho n mã phòng nguyên. Viết mã giả kiểm tra có hai mã giống nhau hay không. In CO hoặc KHONG. Không dùng thao tác sắp xếp.", "5 101 202 105 202 301", "CO", `Đọc n và dãy a.
Với i từ 0 đến n - 2:
    Với j từ i + 1 đến n - 1:
        Nếu a[i] = a[j], in CO và kết thúc.
In KHONG.`],
      ["Quy đổi ngoại tệ thanh toán", "Đọc khoản tiền nguyên theo USD và tỷ giá nguyên VND cho 1 USD. Tính tiền khách nhận sau phí 2% bằng cách bỏ phần lẻ đến đơn vị đồng. In tiền quy đổi trước phí rồi đến tiền nhận.", "27 25015", "675405 661896", `long quyDoi = (long)a[0] * a[1];
Console.WriteLine($"{quyDoi} {quyDoi * 98 / 100}");`],
      ["Ngày trả phòng hợp lệ", "Đọc ngày, tháng và năm dương lịch từ 1900 đến 2100. In CO nếu ngày tồn tại, ngược lại in KHONG. Dùng quy tắc năm nhuận và số ngày theo tháng.", "29 2 2100", "KHONG", `int ngay = a[0], thang = a[1], nam = a[2];
int soNgay;
if (thang < 1 || thang > 12) soNgay = 0;
else if (thang == 2)
{
    bool nhuan = nam % 400 == 0 || (nam % 4 == 0 && nam % 100 != 0);
    soNgay = nhuan ? 29 : 28;
}
else if (thang == 4 || thang == 6 || thang == 9 || thang == 11) soNgay = 30;
else soNgay = 31;
Console.WriteLine(ngay >= 1 && ngay <= soNgay ? "CO" : "KHONG");`],
      ["Phí trả phòng muộn", "Đọc số phút trễ m. Từ 0 đến 30 phút miễn phí, 31–120 phút tính 50.000 đồng, trên 120 phút tính 100.000 đồng.", "31", "50000", `int m = a[0];
Console.WriteLine(m <= 30 ? 0 : m <= 120 ? 50000 : 100000);`],
      ["Tổng số giường theo tầng", "Đọc số tầng n từ 1 đến 100 và số giường tầng 1 là b ≥ 1. Mỗi tầng chẵn có thêm 2 giường so với b, mỗi tầng lẻ có b giường. Dùng vòng lặp in tổng số giường đến hết mỗi tầng, mỗi tổng một dòng.", "5 4", "4\n10\n14\n20\n24", `long tong = 0;
for (int tang = 1; tang <= a[0]; tang++)
{
    tong += a[1] + (tang % 2 == 0 ? 2 : 0);
    Console.WriteLine(tong);
}`],
      ["Sơ đồ ô phòng", "Đọc n từ 1 đến 20. In lưới n × n, đặt X ở đường chéo chính và dấu chấm ở các ô khác.", "3", "X..\n.X.\n..X", `int n = a[0];
for (int i = 0; i < n; i++)
{
    for (int j = 0; j < n; j++) Console.Write(i == j ? 'X' : '.');
    Console.WriteLine();
}`],
      ["Chênh giá phòng", "Viết hàm trả giá phòng cao nhất trừ thấp nhất trong dãy giá không rỗng.", "400 200 600 350", "400", `Console.WriteLine(ChenhLech(a));`, `static long ChenhLech(int[] a)
{
    int min = a[0], max = a[0];
    foreach (int x in a)
    {
        if (x < min) min = x;
        if (x > max) max = x;
    }
    return (long)max - min;
}`],
      ["Kiểm tra mã phòng", "Một mã hợp lệ gồm đúng ba chữ số ASCII và chữ số đầu từ 1 đến 9. In HOP LE hoặc KHONG HOP LE.", "301", "HOP LE", `bool hopLe = s.Length == 3 && s[0] >= '1' && s[0] <= '9';
foreach (char c in s)
    if (c < '0' || c > '9') hopLe = false;
Console.WriteLine(hopLe ? "HOP LE" : "KHONG HOP LE");`],
      ["Ngày bận nhất", "Tệp gồm các dòng ngày;số phòng đã đặt, mỗi ngày xuất hiện đúng một lần và có ít nhất một dòng. Ghi nguyên dòng có số phòng lớn nhất. Nếu có nhiều dòng bằng nhau, lấy dòng cuối.", "T2;14\nT3;18\nT4;18\nT5;5", "T4;18", `int nhieuNhat = -1;
string totNhat = "";
foreach (string dong in File.ReadLines("dulieu.txt"))
{
    int soPhong = int.Parse(dong.Split(';')[1]);
    if (soPhong >= nhieuNhat)
    {
        nhieuNhat = soPhong;
        totNhat = dong;
    }
}
ghi.WriteLine(totNhat);`]
    ]
  },
  {
    ten: "Quán ăn và ca làm việc",
    cau: [
      ["Tách đơn tại chỗ và mang về", "Cho n và n mã đơn khác 0. Mã dương là ăn tại chỗ, mã âm là mang về. Viết mã giả in mã dương trước rồi đến mã âm, giữ thứ tự ban đầu trong mỗi nhóm.", "5 -2 10 -9 12 7", "10 12 7 -2 -9", `Đọc n và mảng a.
Duyệt a lần thứ nhất; nếu x > 0 thì đưa x vào kết quả.
Duyệt a lần thứ hai; nếu x < 0 thì đưa x vào kết quả.
In kết quả trên một dòng.`],
      ["Chia tiền không dư đồng", "Đọc hóa đơn nguyên t ≥ 0 và số người k ≥ 1. Chia đều đến đồng, chênh lệch giữa mọi người tối đa 1 đồng. In mức tiền thấp hơn, mức tiền cao hơn và số người trả mức cao hơn. Nếu chia hết, in hai mức giống nhau và số người trả thêm bằng 0.", "100001 4", "25000 25001 1", `int muc = a[0] / a[1];
int soNguoiTraThem = a[0] % a[1];
Console.WriteLine($"{muc} {muc + (soNguoiTraThem > 0 ? 1 : 0)} {soNguoiTraThem}");`],
      ["Tiền tăng ca", "Đọc số giờ làm nguyên h và lương giờ p (p chẵn). Tám giờ đầu tính theo p; phần vượt tính 1,5 × p. In tổng lương nguyên.", "10 40000", "440000", `long thuong = (long)Math.Min(a[0], 8) * a[1];
long tangCa = (long)Math.Max(a[0] - 8, 0) * a[1] * 3 / 2;
Console.WriteLine(thuong + tangCa);`],
      ["Chia ca theo giờ", "Đọc h từ 0 đến 23. Ca sáng từ 6 đến 13, ca chiều từ 14 đến 21, các giờ khác là ca đêm. In SANG, CHIEU hoặc DEM.", "21", "CHIEU", `int h = a[0];
if (h >= 6 && h < 14) Console.WriteLine("SANG");
else if (h >= 14 && h < 22) Console.WriteLine("CHIEU");
else Console.WriteLine("DEM");`],
      ["Ghép combo đúng ngân sách", "Đọc ngân sách B. Một suất chính giá 12 nghìn, một đồ uống giá 7 nghìn (B cũng tính bằng nghìn và không vượt 500). Đếm số cặp số lượng không âm sao cho mua đúng B, cho phép chỉ mua một loại.", "43", "1", `int dem = 0;
for (int suat = 0; 12 * suat <= a[0]; suat++)
{
    int conLai = a[0] - 12 * suat;
    if (conLai % 7 == 0) dem++;
}
Console.WriteLine(dem);`],
      ["Gọi món tới khi hết chỗ", "Dòng vào bắt đầu bằng sức chứa C, sau đó là dãy số khách của từng nhóm theo hàng chờ, mỗi nhóm ít nhất một người. Nhận các nhóm theo thứ tự, dừng khi nhóm tiếp theo không đủ chỗ. In số nhóm đã nhận và số chỗ còn.", "12 3 4 6 2", "2 5", `int con = a[0], nhom = 0;
for (int i = 1; i < a.Length; i++)
{
    if (a[i] > con) break;
    con -= a[i];
    nhom++;
}
Console.WriteLine($"{nhom} {con}");`],
      ["Tổng doanh thu theo cột", "Dòng vào gồm h, w (1–10), sau đó là h × w doanh thu nguyên theo thứ tự từng hàng. Viết hàm nhận bảng hai chiều và trả mảng tổng từng cột. In tổng theo thứ tự cột.", "2 3 8 4 2 3 6 5", "11 10 7", `int[,] bang = new int[a[0], a[1]];
int viTri = 2;
for (int i = 0; i < bang.GetLength(0); i++)
    for (int j = 0; j < bang.GetLength(1); j++)
        bang[i, j] = a[viTri++];
Console.WriteLine(string.Join(" ", TongCot(bang)));`, `static long[] TongCot(int[,] bang)
{
    long[] tong = new long[bang.GetLength(1)];
    for (int j = 0; j < tong.Length; j++)
        for (int i = 0; i < bang.GetLength(0); i++)
            tong[j] += bang[i, j];
    return tong;
}`],
      ["Món dài tên nhất", "Đọc danh sách tên món phân cách bằng dấu phẩy. Mỗi tên sau khi bỏ khoảng trắng đầu cuối có ít nhất một ký tự. In tên dài nhất. Nếu bằng nhau, lấy tên xuất hiện cuối cùng.", "Cơm, Trà sữa, Mì bò, Bánh mì", "Bánh mì", `string daiNhat = "";
foreach (string mon in s.Split(','))
{
    string ten = mon.Trim();
    if (ten.Length >= daiNhat.Length) daiNhat = ten;
}
Console.WriteLine(daiNhat);`],
      ["Tổng tiền theo dòng món", "Mỗi dòng dạng mã;số lượng;đơn giá. Ghi mã;thành tiền cho từng dòng, thành tiền = số lượng × đơn giá.", "COM;2;40000\nTRA;3;9000", "COM;80000\nTRA;27000", `foreach (string dong in File.ReadLines("dulieu.txt"))
{
    string[] cot = dong.Split(';');
    long tien = (long)int.Parse(cot[1]) * int.Parse(cot[2]);
    ghi.WriteLine($"{cot[0]};{tien}");
}`]
    ]
  },
  {
    ten: "Tiết kiệm và ngân sách",
    cau: [
      ["Tháng đạt mục tiêu", "Cho n, n khoản tiết kiệm không âm theo tháng và mục tiêu m > 0. Viết mã giả in tháng đầu tiên có tổng tích lũy ≥ m, đánh số từ 1. Nếu không đạt in -1.", "4 2 3 0 5 7", "4", `Đọc n, dãy tiết kiệm và m. Đặt tổng ← 0.
Với i từ 1 đến n, cộng khoản tháng i vào tổng.
Nếu tổng ≥ m, in i và kết thúc.
Nếu duyệt hết, in -1.`],
      ["Số dư dự tính", "Đọc số dư đầu kỳ, số tiền gửi thêm mỗi tháng và số tháng. In số dư sau số tháng đã nhập, bỏ qua lãi.", "200000 150000 6", "1100000", `Console.WriteLine(a[0] + (long)a[1] * a[2]);`],
      ["So sánh hai gói gửi", "Đọc số tiền gốc, hai mức lãi nguyên theo phần nghìn và hai phí cố định, theo thứ tự gốc lãiA phíA lãiB phíB. Mỗi gói tính lãi một kỳ, lấy phần nguyên của tiền lãi rồi trừ phí. In A, B hoặc BANG theo gói có tiền nhận cuối kỳ cao hơn.", "1000000 12 4000 9 500", "B", `long von = a[0];
long laiA = von * a[1] / 1000 - a[2];
long laiB = von * a[3] / 1000 - a[4];
Console.WriteLine(laiA == laiB ? "BANG" : laiA > laiB ? "A" : "B");`],
      ["Kiểm tra giao dịch", "Đọc số dư, số tiền rút và mức dư tối thiểu. Nếu số tiền rút dương và số dư sau rút không thấp hơn mức tối thiểu, in số dư mới, còn lại in TU CHOI.", "500000 450000 50000", "50000", `long con = (long)a[0] - a[1];
if (a[1] > 0 && con >= a[2]) Console.WriteLine(con);
else Console.WriteLine("TU CHOI");`],
      ["Lãi nhập gốc", "Đọc tiền gốc p (1–1.000.000), lãi suất tháng r theo phần trăm nguyên (0–10) và số tháng n (0–60). Mỗi tháng cộng phần nguyên của tiền lãi vào số dư. In số dư cuối cùng.", "999 5 3", "1155", `long du = a[0];
for (int thang = 0; thang < a[2]; thang++)
    du += du * a[1] / 100;
Console.WriteLine(du);`],
      ["Áp dụng trừ phí đến khi thiếu tiền", "Đọc số dư đầu kỳ p ≥ 0 và mức phí mỗi kỳ f ≥ 1. Dùng vòng lặp, mỗi kỳ trừ f nếu số dư đủ, dừng khi thiếu tiền. In số kỳ đã trừ và số dư cuối. Số kỳ không vượt 10.000.", "850 120", "7 10", `int du = a[0], ky = 0;
while (du >= a[1])
{
    du -= a[1];
    ky++;
}
Console.WriteLine($"{ky} {du}");`],
      ["Nhóm khoản chi cạnh nhau", "Viết hàm đếm số nhóm phần tử dương liên tiếp trong dãy chênh lệch thực chi. Một nhóm tối đa có toàn phần tử dương và bị ngăn cách bởi số không dương.", "-10 2 4 0 1 3 -5 8", "3", `Console.WriteLine(DemNhom(a));`, `static int DemNhom(int[] a)
{
    int dem = 0;
    for (int i = 0; i < a.Length; i++)
        if (a[i] > 0 && (i == 0 || a[i - 1] <= 0)) dem++;
    return dem;
}`],
      ["Ẩn số tài khoản", "Đọc chuỗi chỉ gồm các chữ số. Thay mọi ký tự trước bốn ký tự cuối bằng *. Chuỗi có tối đa bốn ký tự giữ nguyên.", "0123456789", "******6789", `int an = Math.Max(0, s.Length - 4);
Console.WriteLine(new string('*', an) + s.Substring(an));`],
      ["Số dư từ nhật ký", "Mỗi dòng là một số nguyên có dấu (dương là thu, âm là chi). Ghi tổng lũy kế sau từng giao dịch, mỗi tổng một dòng, số dư đầu kỳ là 0.", "100\n-40\n25", "100\n60\n85", `long du = 0;
foreach (string dong in File.ReadLines("dulieu.txt"))
{
    du += int.Parse(dong);
    ghi.WriteLine(du);
}`]
    ]
  },
  {
    ten: "Sự kiện và đăng ký",
    cau: [
      ["Chọn trước bao nhiêu ghế", "Có n ghế liên tiếp và k là kích thước mỗi nhóm, 1 ≤ k ≤ n. Viết mã giả in số cách chọn một đoạn k ghế liền nhau và liệt kê vị trí ghế đầu của từng đoạn từ trái sang phải, đánh số từ 1. In số cách ở dòng đầu, các vị trí ở dòng sau.", "7 4", "4\n1 2 3 4", `Đọc n, k. Tính số cách ← n - k + 1.
In số cách trên dòng đầu.
Với i từ 1 đến số cách, ghi i lên dòng thứ hai, cách nhau bằng dấu cách.`],
      ["Chia giờ mở cửa thành lượt", "Đọc hai mốc phút bắt đầu và kết thúc, cùng độ dài mỗi lượt d ≥ 1. Mốc kết thúc không nhỏ hơn mốc bắt đầu. In số lượt trọn và số phút còn dư.", "480 780 45", "6 30", `int thoiGian = a[1] - a[0];
Console.WriteLine($"{thoiGian / a[2]} {thoiGian % a[2]}");`],
      ["Đủ điều kiện vào cửa", "Đọc tuổi và biến có vé (0 hoặc 1). Người ít nhất 16 tuổi và có vé được vào. In VAO hoặc TU CHOI.", "16 1", "VAO", `Console.WriteLine(a[0] >= 16 && a[1] == 1 ? "VAO" : "TU CHOI");`],
      ["So thứ tự xếp hàng", "Đọc mã nhóm và số thứ tự của hai khách theo thứ tự nhómA sốA nhómB sốB. Nhóm có mã nhỏ hơn được ưu tiên. Nếu cùng nhóm, ưu tiên số thứ tự nhỏ hơn. In A, B hoặc BANG nếu trùng cả hai.", "2 10 2 4", "B", `int soSanh = a[0].CompareTo(a[2]);
if (soSanh == 0) soSanh = a[1].CompareTo(a[3]);
Console.WriteLine(soSanh < 0 ? "A" : soSanh > 0 ? "B" : "BANG");`],
      ["Ghép cặp số ghế", "Đọc số ghế n từ 3 đến 30 và tổng mục tiêu k. In các cặp ghế i j có 1 ≤ i < j ≤ n và i + j = k, mỗi cặp một dòng, tăng theo i. Nếu không có cặp, in KHONG.", "7 9", "2 7\n3 6\n4 5", `bool timThay = false;
for (int i = 1; i <= a[0]; i++)
{
    int j = a[1] - i;
    if (j <= i || j > a[0]) continue;
    Console.WriteLine($"{i} {j}");
    timThay = true;
}
if (!timThay) Console.WriteLine("KHONG");`],
      ["Sơ đồ ghế theo cột", "Đọc h và w từ 1 đến 20. In h hàng, w ký tự mỗi hàng. Cột lẻ là X, cột chẵn là dấu chấm.", "2 5", "X.X.X\nX.X.X", `for (int i = 0; i < a[0]; i++)
{
    for (int j = 1; j <= a[1]; j++) Console.Write(j % 2 == 1 ? 'X' : '.');
    Console.WriteLine();
}`],
      ["Đếm mã ghế phân biệt", "Viết hàm đếm số phần tử khác nhau trong dãy số ghế nguyên; các mã có thể lặp.", "4 3 4 2 3 2", "3", `Console.WriteLine(PhanBiet(a));`, `static int PhanBiet(int[] a)
{
    int dem = 0;
    for (int i = 0; i < a.Length; i++)
    {
        bool daGap = false;
        for (int j = 0; j < i; j++)
            if (a[j] == a[i]) { daGap = true; break; }
        if (!daGap) dem++;
    }
    return dem;
}`],
      ["Kiểm tra mã đăng ký đối xứng", "Đọc mã s. Bỏ dấu cách và bỏ qua hoa thường theo ToUpperInvariant. In CO nếu chuỗi còn lại đối xứng, kể cả chuỗi rỗng, ngược lại in KHONG.", "Ab 1 bA", "CO", `string ma = s.Replace(" ", "").ToUpperInvariant();
for (int i = 0; i < ma.Length / 2; i++)
{
    if (ma[i] == ma[ma.Length - 1 - i]) continue;
    Console.WriteLine("KHONG");
    return;
}
Console.WriteLine("CO");`],
      ["Gộp bản ghi đăng ký trùng", "Tệp nguồn có mỗi dòng một mã đăng ký không rỗng. Ghi mỗi mã đúng một lần, giữ thứ tự xuất hiện đầu tiên. So sánh chính xác cả hoa thường.", "AB\nCD\nAB\nab\nCD", "AB\nCD\nab", `string[] cacMa = File.ReadAllLines("dulieu.txt");
for (int i = 0; i < cacMa.Length; i++)
{
    bool daGhi = false;
    for (int j = 0; j < i; j++)
    {
        if (cacMa[j] != cacMa[i]) continue;
        daGhi = true;
        break;
    }
    if (!daGhi) ghi.WriteLine(cacMa[i]);
}`]
    ]
  },
  {
    ten: "Văn phòng phẩm và báo cáo",
    cau: [
      ["Kiểm tra mã còn hạn", "Cho một mã 6 chữ số nguyên, hai chữ số cuối là tháng hết hạn và bốn chữ số đầu là năm. Đọc thêm năm và tháng hiện tại. Viết mã giả in CON HAN nếu thời điểm hiện tại không sau tháng hết hạn, ngược lại in HET HAN.", "202612 2027 1", "HET HAN", `Đọc mã, năm hiện tại và tháng hiện tại.
Tách năm hết hạn bằng mã div 100 và tháng hết hạn bằng mã mod 100.
Đổi mỗi mốc về số tháng bằng năm × 12 + tháng.
Nếu mốc hiện tại ≤ mốc hết hạn thì in CON HAN; ngược lại in HET HAN.`],
      ["Quy đổi giấy đóng gói", "Đọc số ram r và số tờ lẻ l. Mỗi ram có 500 tờ, mỗi hộp đóng 2.000 tờ. In số hộp đầy và số tờ còn dư sau khi đóng hộp.", "9 250", "2 750", `long soTo = 500L * a[0] + a[1];
Console.WriteLine($"{soTo / 2000} {soTo % 2000}");`],
      ["Chọn cách mua rẻ nhất", "Đọc số lượng bút n, giá một cây p và giá một gói 5 cây g với g ≤ 5 × p. Có thể mua thừa. In chi phí nhỏ nhất.", "6 9000 30000", "39000", `int n = a[0];
long theoGoi = (long)(n / 5) * a[2];
long muaLe = (long)(n % 5) * a[1];
long phanDu = n % 5 == 0 ? 0 : Math.Min(muaLe, a[2]);
Console.WriteLine(theoGoi + phanDu);`],
      ["Chọn cỡ thùng", "Đọc chiều dài kiện x. Hộp S chứa tối đa 20 cm, M tối đa 35 cm, L tối đa 50 cm. In tên hộp nhỏ nhất vừa kiện hoặc QUA KHO.", "35", "M", `int x = a[0];
if (x <= 20) Console.WriteLine("S");
else if (x <= 35) Console.WriteLine("M");
else if (x <= 50) Console.WriteLine("L");
else Console.WriteLine("QUA KHO");`],
      ["Liệt kê ước", "Đọc n nguyên dương. In toàn bộ ước dương theo thứ tự tăng, mỗi ước một dòng.", "12", "1\n2\n3\n4\n6\n12", `int n = a[0];
for (int i = 1; i <= n; i++)
    if (n % i == 0) Console.WriteLine(i);`],
      ["In khung bảng", "Đọc h và w từ 1 đến 20. In khung h × w. Ô viền là #, ô trong là dấu chấm.", "3 5", "#####\n#...#\n#####", `int h = a[0], w = a[1];
for (int i = 0; i < h; i++)
{
    for (int j = 0; j < w; j++)
    {
        bool vien = i == 0 || i == h - 1 || j == 0 || j == w - 1;
        Console.Write(vien ? '#' : '.');
    }
    Console.WriteLine();
}`],
      ["Chuyển vị ma trận kiểm kê", "Dòng vào gồm h, w (1–10), sau đó là h × w số liệu theo thứ tự từng hàng. Viết hàm trả ma trận chuyển vị. In từng hàng mới, các số cách nhau một dấu cách.", "2 3 4 6 8 1 3 5", "4 1\n6 3\n8 5", `int[,] bang = new int[a[0], a[1]];
int viTri = 2;
for (int i = 0; i < bang.GetLength(0); i++)
    for (int j = 0; j < bang.GetLength(1); j++)
        bang[i, j] = a[viTri++];
int[,] kq = ChuyenVi(bang);
for (int i = 0; i < kq.GetLength(0); i++)
{
    for (int j = 0; j < kq.GetLength(1); j++)
    {
        if (j > 0) Console.Write(' ');
        Console.Write(kq[i, j]);
    }
    Console.WriteLine();
}`, `static int[,] ChuyenVi(int[,] a)
{
    int[,] b = new int[a.GetLength(1), a.GetLength(0)];
    for (int i = 0; i < a.GetLength(0); i++)
        for (int j = 0; j < a.GetLength(1); j++)
            b[j, i] = a[i, j];
    return b;
}`],
      ["Đếm từ có chữ số", "Đọc dòng gồm các từ cách nhau bởi dấu cách. In số từ chứa ít nhất một chữ số ASCII. Mỗi từ chỉ đếm một lần.", "Ghim A4 keo 2x3 B12", "3", `int dem = 0;
foreach (string tu in s.Split(' ', StringSplitOptions.RemoveEmptyEntries))
{
    foreach (char c in tu)
    {
        if (c < '0' || c > '9') continue;
        dem++;
        break;
    }
}
Console.WriteLine(dem);`],
      ["Đánh số dòng báo cáo", "Đọc tệp chứa các dòng văn bản; bỏ dòng trống hoặc chỉ có khoảng trắng. Ghi các dòng còn lại theo dạng số thứ tự. nội dung, giữ nguyên nội dung và đánh số từ 1.", "Muc A\n\nMuc B", "1. Muc A\n2. Muc B", `int thuTu = 1;
foreach (string dong in File.ReadLines("dulieu.txt"))
{
    if (string.IsNullOrWhiteSpace(dong)) continue;
    ghi.WriteLine($"{thuTu}. {dong}");
    thuTu++;
}`]
    ]
  }
];
