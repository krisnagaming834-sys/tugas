orang = ["siti", "budi"]

print(orang[1])

orang.insert(0, "siti")   # Setara dengan unshift (tambah di depan)
orang.insert(2, "budi")   # Setara dengan splice (sisipkan di indeks 2)
orang.append("roni")      # Setara dengan push (tambah di akhir)
print("setelah ditambah:", orang)

orang.pop(0)              # Setara dengan shift (hapus indeks 0)
orang.pop()               # Menghapus elemen terakhir
orang.pop()               # Menghapus elemen terakhir
print("setelah dihapus:", orang)

# Menambahkan dedi di akhir
orang.append("dedi")
print("setelah ditambah dedi:", orang)