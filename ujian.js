public class Latihan1 {
    public static void main(String[] args) {
        int[] nilai = {60, 85, 40, 90, 75, 50, 95};

        // 1. Cari nilai 85
        int target = 85;
        int posisi = -1;
        for (int i = 0; i < nilai.length; i++) {
            if (nilai[i] == target) {
                posisi = i;
                break;
            }
        }
        if (posisi != -1) {
            System.out.println("Nilai " + target + " ditemukan pada index " + posisi);
        } else {
            System.out.println("Nilai " + target + " tidak ditemukan");
        }

        // 2. Saring nilai lulus (>= 75) ke array baru
        int jumlahLulus = 0;
        for (int n : nilai) {
            if (n >= 75) jumlahLulus++;
        }

        int[] lulus = new int[jumlahLulus];
        int k = 0;
        for (int n : nilai) {
            if (n >= 75) lulus[k++] = n;
        }

        System.out.println("Daftar nilai yang lulus:");
        for (int n : lulus) {
            System.out.print(n + " ");
        }
        System.out.println();
    }
}