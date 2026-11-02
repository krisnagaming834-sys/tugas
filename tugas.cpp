#include <iostream>
#include <vector>
#include <string>

// Fungsi bantuan untuk mencetak vector agar rapi seperti console.log
void printVector(const std::string& pesan, const std::vector<std::string>& vec) {
    std::cout << pesan << " [";
    for(size_t i = 0; i < vec.size(); ++i) {
        std::cout << "'" << vec[i] << "'";
        if (i < vec.size() - 1) std::cout << ", ";
    }
    std::cout << "]\n";
}

int main() {
    std::vector<std::string> orang = {"siti", "budi"};

    std::cout << orang[1] << std::endl;

    orang.insert(orang.begin(), "siti");      // Setara dengan unshift
    orang.insert(orang.begin() + 2, "budi");  // Setara dengan splice
    orang.push_back("roni");                  // Setara dengan push
    
    printVector("setelah ditambah:", orang);

    orang.erase(orang.begin());               // Setara dengan shift
    orang.pop_back();                         // Menghapus elemen terakhir
    orang.pop_back();                         // Menghapus elemen terakhir
    
    printVector("setelah dihapus:", orang);

    // Menambahkan dedi di akhir
    orang.push_back("dedi");
    printVector("setelah ditambah dedi:", orang);

    return 0;
}