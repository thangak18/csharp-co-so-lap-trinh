import { deThi } from "./de-thuc-hanh-data.js";

const phanThi = [
    ["I. Biểu diễn thuật toán", "1 điểm", [1]],
    ["II. Nhập xuất và tính toán", "1,5 điểm", [2]],
    ["III. Điều kiện và phép toán", "Chọn 1 trong 2 câu · 1,5 điểm", [3, 4]],
    ["IV. Cấu trúc lặp", "Chọn 1 trong 2 câu · 2 điểm", [5, 6]],
    ["V. Mảng, chuỗi, hàm và tệp tin", "4 điểm · Câu 7–8: 1,5 điểm/câu · Câu 9: 1 điểm", [7, 8, 9]]
];

function indent(text, width) {
    return text.split("\n").map(line => line ? " ".repeat(width) + line : line).join("\n");
}

export function maNguon(soCau, loiGiai, ham) {
    if (soCau === 1) return loiGiai;

    let using = "using System;";
    let body = 'int[] a = Array.ConvertAll((Console.ReadLine() ?? "").Split(\' \', StringSplitOptions.RemoveEmptyEntries), int.Parse);\n';
    if (soCau === 8) body = 'string s = Console.ReadLine() ?? "";\n';
    if (soCau === 9) {
        using += "\nusing System.IO;";
        body = 'using var ghi = new StreamWriter("ketqua.txt");\n';
    }
    if (loiGiai.includes("CultureInfo")) using += "\nusing System.Globalization;";

    const methods = ham ? "\n\n" + indent(ham, 4) : "";
    return `${using}

class Program
{
    static void Main()
    {
${indent(body + loiGiai, 8)}
    }${methods}
}`;
}

function element(tag, content = "", className = "") {
    const el = document.createElement(tag);
    if (content) el.textContent = content;
    if (className) el.className = className;
    return el;
}

function sample(label, value) {
    const col = element("div");
    col.append(element("div", label, "lab"), element("pre", value));
    return col;
}

function renderQuestion(soCau, [ten, yeuCau, dauVao, dauRa, loiGiai, ham]) {
    const article = element("article", "", "q exam-question");
    article.append(element("h4", `Câu ${soCau}. ${ten}`), element("p", yeuCau));

    const example = element("div", "", "sample");
    const io = element("div", "", "io");
    io.append(
        sample(soCau === 9 ? "dulieu.txt" : "Dữ liệu vào", dauVao),
        sample(soCau === 9 ? "ketqua.txt" : "Kết quả", dauRa)
    );
    example.append(io);
    article.append(example);

    const details = element("details");
    details.append(element("summary", soCau === 1 ? "Xem đáp án mã giả" : "Xem chương trình C# mẫu"));
    const code = maNguon(soCau, loiGiai, ham);
    const block = element("pre", "", "exam-solution");
    block.append(element("code", code));
    const copy = element("button", "Sao chép đáp án", "btn grade");
    copy.type = "button";
    copy.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(code);
            copy.textContent = "Đã sao chép";
        } catch {
            copy.textContent = "Hãy chọn và sao chép đoạn mã";
        }
    });
    details.append(block, copy);
    article.append(details);

    return article;
}

function renderExam(exam, index) {
    const section = element("section", "", "exam-section");
    const title = element("h2", `Đề ${index + 1} · ${exam.ten}`);
    title.tabIndex = -1;
    section.append(title);

    const instructions = element("div", "", "q exam-guide");
    instructions.append(
        element("p", "Làm câu 1, 2 và 7–9. Chọn một câu ở phần III và một câu ở phần IV. Viết mã giả câu 1 riêng, chạy từng câu C# trong một dự án Console riêng."),
        element("p", "Dữ liệu hợp lệ. Các bài số và mảng nhận một dòng, cách nhau bằng dấu cách. Mảng có từ 1 đến 100 phần tử. Câu chuỗi đọc nguyên một dòng. Số nguyên có trị tuyệt đối tối đa 10.000.000, số lần lặp tối đa 10.000 nếu câu không ghi giới hạn khác."),
        element("p", "Tệp dulieu.txt và ketqua.txt nằm trong thư mục làm việc. Dữ liệu số tiền dùng đơn vị đồng. Đầu ra thập phân dùng dấu chấm.")
    );
    section.append(instructions);

    for (const [ten, diem, soCau] of phanThi) {
        const part = element("section", "", "exam-part");
        part.append(element("h3", `${ten} · ${diem}`));
        part.append(...soCau.map(n => renderQuestion(n, exam.cau[n - 1])));
        section.append(part);
    }
    return section;
}

function init() {
    const nav = document.querySelector("#chon-de");
    const container = document.querySelector("#de-thi");
    const links = deThi.map((exam, i) => {
        const link = element("a", `Đề ${i + 1}`);
        link.href = `#de-${String(i + 1).padStart(2, "0")}`;
        link.title = exam.ten;
        return link;
    });
    nav.append(...links);

    let current = -1;
    function selectFromHash(focus = false) {
        const match = links.findIndex(link => link.hash === location.hash);
        const index = Math.max(0, match);
        if (current === index) return;
        if (current >= 0) links[current].removeAttribute("aria-current");
        links[index].setAttribute("aria-current", "page");
        const section = renderExam(deThi[index], index);
        container.replaceChildren(section);
        if (focus) section.querySelector("h2").focus({ preventScroll: true });
        current = index;
    }

    selectFromHash();
    window.addEventListener("hashchange", () => selectFromHash(true));
}

if (typeof document !== "undefined") init();
