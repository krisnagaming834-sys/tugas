import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Latihan2 {
    public static void main(String[] args) {
        List<String> produk = Arrays.asList("Laptop", "Mouse", "Keyboard", "Monitor", "Headset");

        // 1. Cari produk "Keyboard"
        if (produk.contains("Keyboard")) {
            System.out.println("Produk Keyboard ditemukan pada index " + produk.indexOf("Keyboard"));
        } else {
            System.out.println("Produk Keyboard tidak ditemukan");
        }

        // 2. Filter nama produk dengan panjang > 5 karakter
        List<String> hasil = new ArrayList<>();
        for (String x : produk) {
            if (x.length() > 5) {
                hasil.add(x);
            }
        }

        System.out.println("Produk dengan panjang nama > 5: " + hasil);
    }
}