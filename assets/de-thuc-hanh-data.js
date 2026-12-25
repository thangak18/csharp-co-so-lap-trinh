// Câu 1 là mã giả. Các câu còn lại là thân Main, trừ hàm riêng của câu 7.
export const deThi = [
  {
    ten: "Bán hàng và tồn kho",
    cau: [
      ["Tìm giá nhỏ nhất", "Cho n ≥ 1 và n giá nguyên. Viết mã giả tìm giá nhỏ nhất và vị trí xuất hiện đầu tiên, đánh số từ 1.", "4 35 20 28 20", "20 2", `Đọc n và giá đầu tiên; đặt min ← giá đầu, vị trí ← 1.
Với i từ 2 đến n:
    Đọc giá. Nếu giá < min thì gán min ← giá và vị trí ← i.
In min và vị trí.`],
      ["Phiếu bán hàng", "Đọc số lượng q, đơn giá p và phí giao hàng f. In tiền hàng q × p và số tiền phải trả. Các khoản tính bằng đồng.", "4 12500 20000", "50000 70000", `long tienHang = (long)a[0] * a[1];
Console.WriteLine($"{tienHang} {tienHang + a[2]}");`],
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
      ["Hàng dưới định mức", "Đọc dãy mức tồn kho trên một dòng. Viết hàm đếm số mặt hàng có tồn kho nhỏ hơn 10.", "8 10 0 14 9", "3", `Console.WriteLine(ThongKe(a));`, `static int ThongKe(int[] a)
{
    int dem = 0;
    foreach (int x in a)
        if (x < 10) dem++;
    return dem;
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
      ["Chuyến đến đầu tiên đủ chỗ", "Cho số khách k ≥ 1 và dãy số ghế trống của n chuyến. Viết mã giả tìm chỉ số từ 1 của chuyến đầu tiên có ít nhất k ghế. In -1 nếu không có.", "4 3 2 4 6", "3", `Đọc k và n, sau đó duyệt n chuyến từ 1 đến n.
Nếu số ghế của chuyến i ≥ k, in i và kết thúc.
Duyệt hết mà chưa tìm thấy thì in -1.`],
      ["Tổng cước giao hàng", "Đọc quãng đường nguyên d (km), giá mỗi km p và phí lấy hàng f. In tổng cước f + d × p.", "12 4500 15000", "69000", `Console.WriteLine((long)a[0] * a[1] + a[2]);`],
      ["Phí gửi xe", "Đọc số giờ nguyên h ≥ 1. Giờ đầu 8.000 đồng, mỗi giờ tiếp theo 4.000 đồng, tối đa 40.000 đồng. In phí.", "11", "40000", `long phi = 8000 + 4000L * (a[0] - 1);
Console.WriteLine(Math.Min(phi, 40000));`],
      ["Đủ tải hay không", "Đọc tải trọng tối đa và khối lượng của hai kiện hàng. In DU nếu chở được cả hai; nếu vượt tải in khối lượng vượt.", "100 55 52", "7", `long vuot = (long)a[1] + a[2] - a[0];
if (vuot > 0) Console.WriteLine(vuot);
else Console.WriteLine("DU");`],
      ["Tổng các mốc chẵn", "Đọc n. Tính tổng 2 + 4 + … + số chẵn lớn nhất không vượt quá n bằng vòng lặp.", "9", "20", `long tong = 0;
for (int i = 2; i <= a[0]; i += 2)
    tong += i;
Console.WriteLine(tong);`],
      ["Vạch hướng dẫn", "Đọc chiều cao h từ 1 đến 20. Hàng i (tính từ 1) gồm i ký tự; hàng lẻ dùng +, hàng chẵn dùng -.", "4", "+\n--\n+++\n----", `for (int i = 1; i <= a[0]; i++)
{
    for (int j = 0; j < i; j++)
        Console.Write(i % 2 == 0 ? '-' : '+');
    Console.WriteLine();
}`],
      ["Tổng ghế còn sau khi đặt", "Viết hàm tính tổng số ghế trống trong dãy ghế trống của các chuyến.", "0 3 5 2", "10", `Console.WriteLine(TongGhe(a));`, `static long TongGhe(int[] a)
{
    long tong = 0;
    foreach (int ghe in a) tong += ghe;
    return tong;
}`],
      ["Chuẩn hóa biển số", "Đọc một dòng. Bỏ các dấu cách và dấu chấm, đổi chữ cái thành chữ hoa theo ToUpperInvariant, giữ các ký tự khác.", "59 a1.123.45", "59A112345", `foreach (char c in s)
    if (c != ' ' && c != '.')
        Console.Write(char.ToUpperInvariant(c));
Console.WriteLine();`],
      ["Chuyến còn đủ chỗ", "Mỗi dòng có dạng mã;số ghế trống. Ghi nguyên dòng nếu còn ít nhất 4 ghế.", "X1;2\nX2;4\nX3;8", "X2;4\nX3;8", `foreach (string dong in File.ReadLines("dulieu.txt"))
{
    string[] cot = dong.Split(';');
    if (int.Parse(cot[1]) >= 4) ghi.WriteLine(dong);
}`]
    ]
  },
  {
    ten: "Điểm số và kết quả học tập",
    cau: [
      ["Điểm cao cuối cùng", "Cho n ≥ 1 và n điểm nguyên. Viết mã giả tìm điểm cao nhất và vị trí xuất hiện cuối, tính từ 1.", "5 7 9 9 3 9", "9 5", `Đọc n và điểm đầu tiên; đặt max ← điểm đầu, vị trí ← 1.
Với i từ 2 đến n, đọc điểm.
Nếu điểm ≥ max thì cập nhật max và vị trí ← i.
In max và vị trí.`],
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
      ["Bảng điểm tích lũy", "Đọc n ≥ 1. In n tổng tích lũy S₁, …, Sₙ, mỗi tổng một dòng, với Sᵢ = 1 + 2 + … + i.", "4", "1\n3\n6\n10", `long tong = 0;
for (int i = 1; i <= a[0]; i++)
{
    tong += i;
    Console.WriteLine(tong);
}`],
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
      ["Danh sách đạt", "Mỗi dòng có dạng mã;điểm nguyên. Ghi các mã có điểm từ 5 trở lên.", "SV01;4\nSV02;5\nSV03;9", "SV02\nSV03", `foreach (string dong in File.ReadLines("dulieu.txt"))
{
    string[] cot = dong.Split(';');
    if (int.Parse(cot[1]) >= 5) ghi.WriteLine(cot[0]);
}`]
    ]
  },
  {
    ten: "Thư viện và mượn sách",
    cau: [
      ["Đếm số lần xuất hiện", "Cho n và dãy n mã sách nguyên, sau đó là mã x. Viết mã giả đếm số lần x xuất hiện.", "4 10 12 10 14 10", "2", `Đọc n, dãy a và x.
Đặt đếm ← 0.
Duyệt từng mã trong a, nếu bằng x thì tăng đếm.
In đếm.`],
      ["Phí thẻ thư viện", "Đọc số tháng m và giá mỗi tháng p. Phí phát hành thẻ cố định 25.000 đồng. In tổng tiền.", "6 10000", "85000", `Console.WriteLine(25000 + (long)a[0] * a[1]);`],
      ["Phí quá hạn", "Đọc số ngày trễ d. Tối đa 2 ngày đầu được miễn phí, các ngày tiếp theo 3.000 đồng mỗi ngày. In phí phạt.", "5", "9000", `Console.WriteLine(3000L * Math.Max(0, a[0] - 2));`],
      ["Hạn mức mượn", "Đọc loại thẻ t (1 = thường, 2 = mở rộng), số sách đang giữ và số muốn mượn. Hạn mức tương ứng 3 và 6 cuốn. In DUOC hoặc KHONG.", "2 4 2", "DUOC", `int gioiHan = a[0] == 1 ? 3 : 6;
Console.WriteLine((long)a[1] + a[2] <= gioiHan ? "DUOC" : "KHONG");`],
      ["Mã có hai chữ số giống nhau", "Đọc hai số L, R với 10 ≤ L ≤ R ≤ 99. In mỗi số trong đoạn có hàng chục bằng hàng đơn vị trên một dòng.", "17 37", "22\n33", `for (int i = a[0]; i <= a[1]; i++)
    if (i / 10 == i % 10) Console.WriteLine(i);`],
      ["Hàng nhãn số", "Đọc n từ 1 đến 9. Hàng thứ i ghi chữ số i lặp i lần, không chèn dấu cách.", "4", "1\n22\n333\n4444", `for (int i = 1; i <= a[0]; i++)
{
    for (int j = 0; j < i; j++) Console.Write(i);
    Console.WriteLine();
}`],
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
      ["Tổng ngày trễ", "Mỗi dòng có dạng mã;số ngày trễ. Ghi vào tệp kết quả duy nhất một dòng là tổng số ngày trễ.", "A;2\nB;0\nC;7", "9", `long tong = 0;
foreach (string dong in File.ReadLines("dulieu.txt"))
    tong += int.Parse(dong.Split(';')[1]);
ghi.WriteLine(tong);`]
    ]
  },
  {
    ten: "Hóa đơn nước và điện",
    cau: [
      ["Duyệt chỉ số tăng dần", "Cho n ≥ 1 và n chỉ số liên tiếp. Viết mã giả kiểm tra chỉ số sau luôn lớn hơn hoặc bằng chỉ số trước. In CO hoặc KHONG.", "4 30 35 35 40", "CO", `Đọc n và chỉ số trước.
Lặp từ 2 đến n:
    Đọc chỉ số mới. Nếu mới < trước thì in KHONG và kết thúc.
    Gán trước ← mới.
In CO.`],
      ["Hóa đơn hai khoản", "Đọc chỉ số nước cũ, chỉ số mới ≥ chỉ số cũ, và đơn giá p. In mức tiêu thụ và tiền phải trả gồm tiền nước cộng 15.000 đồng phí cố định.", "20 32 8000", "12 111000", `int muc = a[1] - a[0];
Console.WriteLine($"{muc} {15000 + (long)muc * a[2]}");`],
      ["Giá lũy tiến hai bậc", "Đọc mức tiêu thụ n. 10 đơn vị đầu giá 6.000 đồng mỗi đơn vị, phần vượt giá 8.000 đồng. In số tiền.", "13", "84000", `long tien = 6000L * Math.Min(a[0], 10) + 8000L * Math.Max(0, a[0] - 10);
Console.WriteLine(tien);`],
      ["Cảnh báo tăng tiêu thụ", "Đọc mức dùng tháng trước p và tháng này q. In CANH BAO nếu q lớn hơn p ít nhất 20 đơn vị, còn lại in BINH THUONG.", "35 55", "CANH BAO", `Console.WriteLine((long)a[1] - a[0] >= 20 ? "CANH BAO" : "BINH THUONG");`],
      ["Tổng bình phương", "Đọc n. Dùng vòng lặp tính 1² + 2² + … + n².", "4", "30", `long tong = 0;
for (int i = 1; i <= a[0]; i++) tong += (long)i * i;
Console.WriteLine(tong);`],
      ["Số tháng vượt ngưỡng", "Dòng vào gồm ngưỡng t rồi ít nhất một mức tiêu thụ theo tháng. In số tháng có mức tiêu thụ lớn hơn t.", "20 20 30 11 22", "2", `int dem = 0;
for (int i = 1; i < a.Length; i++)
    if (a[i] > a[0]) dem++;
Console.WriteLine(dem);`],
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
      ["Trích mức tiêu thụ", "Mỗi dòng dạng mã;chỉ số cũ;chỉ số mới. Ghi mỗi dòng dạng mã;mức tiêu thụ theo đúng thứ tự.", "A;18;29\nB;50;50", "A;11\nB;0", `foreach (string dong in File.ReadLines("dulieu.txt"))
{
    string[] cot = dong.Split(';');
    int muc = int.Parse(cot[2]) - int.Parse(cot[1]);
    ghi.WriteLine($"{cot[0]};{muc}");
}`]
    ]
  },
  {
    ten: "Đặt phòng khách sạn",
    cau: [
      ["Tìm phòng đúng yêu cầu", "Cho n sức chứa và số khách k. Viết mã giả tìm sức chứa nhỏ nhất mà vẫn đủ cho k khách. Không có phòng phù hợp thì in -1.", "4 2 6 4 8 3", "4", `Đọc n, dãy sức chứa và k. Đặt tốt nhất ← -1.
Duyệt mỗi sức chứa x:
    Nếu x ≥ k và (tốt nhất = -1 hoặc x < tốt nhất), đặt tốt nhất ← x.
In tốt nhất.`],
      ["Tạm tính tiền phòng", "Đọc số đêm, giá mỗi đêm và tiền cọc. In tiền phòng và số còn phải đóng. Tiền cọc không vượt quá tiền phòng.", "3 350000 200000", "1050000 850000", `long tien = (long)a[0] * a[1];
Console.WriteLine($"{tien} {tien - a[2]}");`],
      ["Ưu đãi lưu trú", "Đọc số đêm n và giá phòng p là bội của 100. Từ 7 đêm giảm 15%, từ 3 đến 6 đêm giảm 5%, còn lại không giảm.", "7 200000", "1190000", `int n = a[0];
int giam = n >= 7 ? 15 : n >= 3 ? 5 : 0;
Console.WriteLine((long)n * a[1] * (100 - giam) / 100);`],
      ["Phí trả phòng muộn", "Đọc số phút trễ m. Từ 0 đến 30 phút miễn phí, 31–120 phút tính 50.000 đồng, trên 120 phút tính 100.000 đồng.", "31", "50000", `int m = a[0];
Console.WriteLine(m <= 30 ? 0 : m <= 120 ? 50000 : 100000);`],
      ["Liệt kê số phòng", "Đọc tầng t từ 1 đến 9 và số phòng n từ 1 đến 9. In mã phòng t × 100 + i của từng i từ 1 đến n, mỗi mã một dòng.", "3 4", "301\n302\n303\n304", `for (int i = 1; i <= a[1]; i++)
    Console.WriteLine(a[0] * 100 + i);`],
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
      ["Lọc phòng trống", "Mỗi dòng có dạng mã;trạng thái (0 là trống, 1 là đã đặt). Ghi mỗi mã phòng trống trên một dòng.", "A01;1\nA02;0\nB01;0", "A02\nB01", `foreach (string dong in File.ReadLines("dulieu.txt"))
{
    string[] cot = dong.Split(';');
    if (cot[1] == "0") ghi.WriteLine(cot[0]);
}`]
    ]
  },
  {
    ten: "Quán ăn và ca làm việc",
    cau: [
      ["Tổng doanh thu ca", "Cho n và n số tiền từng đơn. Viết mã giả in tổng và số đơn có tiền từ 100.000 đồng trở lên.", "4 50000 100000 120000 90000", "360000 2", `Đọc n, đặt tổng ← 0 và đếm ← 0.
Đọc từng đơn x, cộng x vào tổng.
Nếu x ≥ 100000 thì tăng đếm.
In tổng và đếm.`],
      ["Tiền một bàn ăn", "Đọc số suất chính, giá suất chính, số đồ uống và giá đồ uống. In tổng tiền.", "3 45000 2 15000", "165000", `long tien = (long)a[0] * a[1] + (long)a[2] * a[3];
Console.WriteLine(tien);`],
      ["Tiền tăng ca", "Đọc số giờ làm nguyên h và lương giờ p (p chẵn). Tám giờ đầu tính theo p; phần vượt tính 1,5 × p. In tổng lương nguyên.", "10 40000", "440000", `long thuong = (long)Math.Min(a[0], 8) * a[1];
long tangCa = (long)Math.Max(a[0] - 8, 0) * a[1] * 3 / 2;
Console.WriteLine(thuong + tangCa);`],
      ["Chia ca theo giờ", "Đọc h từ 0 đến 23. Ca sáng từ 6 đến 13, ca chiều từ 14 đến 21, các giờ khác là ca đêm. In SANG, CHIEU hoặc DEM.", "21", "CHIEU", `int h = a[0];
if (h >= 6 && h < 14) Console.WriteLine("SANG");
else if (h >= 14 && h < 22) Console.WriteLine("CHIEU");
else Console.WriteLine("DEM");`],
      ["Tiền lẻ theo mệnh giá", "Đọc số tiền n. In các bội dương của 5.000 không vượt n từ lớn xuống nhỏ, mỗi số một dòng.", "16000", "15000\n10000\n5000", `for (int i = a[0] / 5000 * 5000; i > 0; i -= 5000)
    Console.WriteLine(i);`],
      ["Tam giác ngược", "Đọc n từ 1 đến 20. In n hàng sao căn trái, hàng đầu n sao và mỗi hàng sau giảm một sao.", "4", "****\n***\n**\n*", `for (int i = a[0]; i >= 1; i--)
{
    for (int j = 0; j < i; j++) Console.Write('*');
    Console.WriteLine();
}`],
      ["Số ca trên trung bình", "Viết hàm đếm số ca có doanh thu lớn hơn trung bình cộng của cả dãy không rỗng.", "10 20 30 40", "2", `Console.WriteLine(TrenTrungBinh(a));`, `static int TrenTrungBinh(int[] a)
{
    long tong = 0;
    foreach (int x in a) tong += x;
    int dem = 0;
    foreach (int x in a)
        if ((long)x * a.Length > tong) dem++;
    return dem;
}`],
      ["Đếm số món", "Đọc danh sách món ngăn bằng dấu phẩy. Bỏ mục rỗng hoặc chỉ có dấu cách. In số món còn lại.", "Cơm, ,Trà,,Canh,", "3", `int dem = 0;
foreach (string mon in s.Split(','))
    if (mon.Trim().Length > 0) dem++;
Console.WriteLine(dem);`],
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
      ["Phí tài khoản", "Đọc số dư. Dưới 500.000 đồng thu 15.000 đồng; từ 500.000 đến dưới 2 triệu thu 8.000 đồng; còn lại miễn phí. In phí.", "500000", "8000", `int du = a[0];
Console.WriteLine(du < 500000 ? 15000 : du < 2000000 ? 8000 : 0);`],
      ["Kiểm tra giao dịch", "Đọc số dư, số tiền rút và mức dư tối thiểu. Nếu số tiền rút dương và số dư sau rút không thấp hơn mức tối thiểu, in số dư mới, còn lại in TU CHOI.", "500000 450000 50000", "50000", `long con = (long)a[0] - a[1];
if (a[1] > 0 && con >= a[2]) Console.WriteLine(con);
else Console.WriteLine("TU CHOI");`],
      ["Tăng khoản gửi mỗi tháng", "Đọc khoản gửi tháng đầu p, mức tăng d và số tháng n. Dùng vòng lặp tính tổng gửi khi mỗi tháng sau tăng d so với tháng trước.", "100 50 4", "700", `long tong = 0, gui = a[0];
for (int i = 0; i < a[2]; i++)
{
    tong += gui;
    gui += a[1];
}
Console.WriteLine(tong);`],
      ["Cộng các chữ số lẻ", "Đọc n nguyên dương. Dùng phép chia nguyên và vòng lặp cộng các chữ số lẻ của n.", "57104", "13", `int tong = 0;
for (int n = a[0]; n > 0; n /= 10)
{
    int chuSo = n % 10;
    if (chuSo % 2 != 0) tong += chuSo;
}
Console.WriteLine(tong);`],
      ["Tháng chi vượt dự toán", "Dãy a biểu diễn chênh lệch thực chi trừ dự toán. Viết hàm tìm chỉ số từ 1 đầu tiên có a[i] > 0, trả -1 nếu không có.", "-10 0 -5 3 6", "4", `Console.WriteLine(Vuot(a));`, `static int Vuot(int[] a)
{
    for (int i = 0; i < a.Length; i++)
        if (a[i] > 0) return i + 1;
    return -1;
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
      ["Đếm lượt đầy chỗ", "Cho n, sức chứa k và n số người đăng ký. Viết mã giả đếm số buổi có lượng đăng ký ít nhất bằng sức chứa.", "4 20 10 20 25 18", "2", `Đọc n và k. Đặt đếm ← 0.
Lặp n lần: đọc số người x, nếu x ≥ k thì tăng đếm.
In đếm.`],
      ["Tiền bán vé hai loại", "Đọc số vé thường và số vé ưu đãi. Giá lần lượt là 80.000 và 50.000 đồng. In tổng doanh thu.", "4 3", "470000", `Console.WriteLine(a[0] * 80000L + a[1] * 50000L);`],
      ["Đủ điều kiện vào cửa", "Đọc tuổi và biến có vé (0 hoặc 1). Người ít nhất 16 tuổi và có vé được vào. In VAO hoặc TU CHOI.", "16 1", "VAO", `Console.WriteLine(a[0] >= 16 && a[1] == 1 ? "VAO" : "TU CHOI");`],
      ["Đổi vé", "Đọc số giờ còn lại trước sự kiện và giá vé p là bội của 100. Từ 48 giờ trở lên hoàn 100%, từ 24 đến 47 giờ hoàn 50%, còn lại hoàn 0%. In số tiền hoàn.", "30 80000", "40000", `int h = a[0];
int tyLe = h >= 48 ? 100 : h >= 24 ? 50 : 0;
Console.WriteLine((long)a[1] * tyLe / 100);`],
      ["Số thứ tự xen kẽ", "Đọc n. In mỗi số từ 1 đến n trên một dòng; số lẻ giữ nguyên, số chẵn đổi sang số đối.", "5", "1\n-2\n3\n-4\n5", `for (int i = 1; i <= a[0]; i++)
    Console.WriteLine(i % 2 == 0 ? -i : i);`],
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
      ["Danh sách xác nhận", "Mỗi dòng là mã;trạng thái (OK hoặc CHO). Ghi các mã có trạng thái OK, mỗi mã một dòng.", "D1;CHO\nD2;OK\nD3;OK", "D2\nD3", `foreach (string dong in File.ReadLines("dulieu.txt"))
{
    string[] cot = dong.Split(';');
    if (cot[1] == "OK") ghi.WriteLine(cot[0]);
}`]
    ]
  },
  {
    ten: "Văn phòng phẩm và báo cáo",
    cau: [
      ["Tìm đoạn tăng đầu tiên", "Cho n ≥ 2 và n số liệu. Viết mã giả tìm vị trí từ 1 của số đầu tiên lớn hơn số ngay trước nó. In -1 nếu không có.", "5 5 5 4 6 8", "4", `Đọc n và phần tử đầu, gán vào trước.
Với i từ 2 đến n, đọc x.
Nếu x > trước thì in i và kết thúc. Nếu không, gán trước ← x.
Duyệt hết thì in -1.`],
      ["Báo giá bộ dụng cụ", "Đọc số bộ n, đơn giá p và phí vận chuyển f. Thuế là 10% tiền hàng, p là bội của 10. In tiền thuế và tổng phải trả.", "5 20000 18000", "10000 128000", `long tienHang = (long)a[0] * a[1];
long thue = tienHang / 10;
Console.WriteLine($"{thue} {tienHang + thue + a[2]}");`],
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
      ["Dãy không giảm", "Viết hàm kiểm tra dãy không giảm. In CO nếu mọi cặp liên tiếp thỏa a[i] ≥ a[i-1], còn lại in KHONG.", "2 2 5 4", "KHONG", `Console.WriteLine(KhongGiam(a) ? "CO" : "KHONG");`, `static bool KhongGiam(int[] a)
{
    for (int i = 1; i < a.Length; i++)
        if (a[i] < a[i - 1]) return false;
    return true;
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
