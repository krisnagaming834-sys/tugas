let orang = ["siti", "budi"];

console.log(orang[1]); // Output: budi

orang.unshift("siti");       // Setara dengan insert(0, ...)
orang.splice(2, 0, "budi");  // Setara dengan insert(2, ...)
orang.push("roni");          // Setara dengan append(...)
console.log("setelah ditambah:", orang);

orang.shift();               // Setara dengan pop(0)
orang.pop();                 // Setara dengan pop()
orang.pop();                 // Setara dengan pop()
console.log("setelah dihapus:", orang); // Output saat ini: ["siti", "budi"]

// Menambahkan dedi
orang.push("dedi");
console.log("setelah ditambah dedi:", orang);