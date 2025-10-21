let n = +prompt("تعداد درس هارا وارد کنید.");

let s = 0; //جمع حاصل ضرب نمره و ضریب
let sumz = 0; //جمع ضرایب که جمع حاصل ضرب نمره ها رو قراره تقسیم بهش کنیم

for (let i = 1; i <= n; i++) {
  let m = +prompt("نمره درس را وارد کنید" + i);
  let z = +prompt("ضریب درس را وارد کنید" + i);

  s += m * z;
  sumz += z;
}

let average = s / sumz;

console.log(average);
