/*	NOTE : Class Name should be Main */
// Warning: Printing unwanted or ill-formatted data to output will cause the test cases to fail

// uncomment this if you want to read input.
//imports for BufferedReader
import java.io.BufferedReader;
import java.io.InputStreamReader;

//import for Scanner and other utility classes
import java.util.*;

class Main {
    public static StringBuilder removeSpace(String s) {
        StringBuilder sb = new StringBuilder();
        boolean prevSpace = false;
        
        for (char c : s.toCharArray()) {
            if (c == ' ') {
                if (!prevSpace) {
                    sb.append(c);
                }
                prevSpace = true;
            } else {
                sb.append(c);
                prevSpace = false;
            }
        }
        
        return sb;
    }
    
	public static void main(String args[] ) throws Exception {
// 		Sample code to perform I/O
//          * Use either of these methods for input

		//BufferedReader
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in,"UTF-8"));
        String s = br.readLine();   // Reading input from STDIN
        StringBuilder sb = new StringBuilder(s);
        
        while (sb.charAt(0) == ' ')  {
            sb.deleteCharAt(0);
        }
        
        while(sb.charAt(sb.length()) == ' ') {
            sb.deleteCharAt(sb.length());
        }
        
        sb = removeSpace(sb.toString());
        
        System.out.println(sb.toString());
// 		//Scanner
//         Scanner s = new Scanner(System.in);
//         String name = s.nextLine();   // Reading input from STDIN
//         System.out.println(name);    // Writing output to STDOUT
        

		//Write your code here  
	}  

}
