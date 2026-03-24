public class PassByRefference {
    public static void main(String[] args) {
        Data x = new Data();
        x.number = 1000;

        addNumber(x);

        System.out.print("X " + x.number);
        Hello.greetting();
    }

    public static void addNumber(Data data){
        data.number++;
    }
}