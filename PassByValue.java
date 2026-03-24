public class PassByValue {
    public static void main(String[] args) {
        int x = 1000;
        addNumber(x);
        System.out.println("X " + x); // println → ขึ้นบรรทัดใหม่

        Foo f1 = new Foo();
        f1.total = 10;
        f1.addTotal(); // f1.total = 11
        System.out.println(f1.total);

        Foo f2 = new Foo();
        f2.total = f1.total; // เริ่มจาก 11
        f2.addTotal(); // f2.total = 12
        System.out.println(f2.total);
    }

    public static void addNumber(int number){
        number++; // primitive → ไม่เปลี่ยนค่า x
    }
}