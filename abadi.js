let daftarlagu = ["ini abadi", "monokrom"];

// Insert pada index ke-1
daftarlagu.splice(1, 0, "everything u are");

// Push_back (tambah ke akhir)
daftarlagu.push("aitakatta");

// Erase element pertama (index 0)
daftarlagu.shift();

// Print dengan spasi sebagai pemisah
console.log(daftarlagu.join(" "));