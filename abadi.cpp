#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> daftarlagu = {"ini abadi", "monokrom"};
    
    daftarlagu.insert(daftarlagu.begin() + 1, "everything u are");
    daftarlagu.push_back("aitakatta");
    daftarlagu.erase(daftarlagu.begin());
     for (string item : daftarlagu) {
        cout << item << " ";
    }
    
    return 0;
}