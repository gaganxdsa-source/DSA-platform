/** Blank programs that already read stdin the way online judges expect. */
export class StarterTemplates {
  static all() {
    return {
      python: `import sys

sys.setrecursionlimit(100000)


def main():
    data = sys.stdin.read().split()
    # TODO: read the input described in the problem, then print the answer
    print(data)


main()
`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: read the input described in the problem, then print the answer
    }
}
`,
      cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    // TODO: read the input described in the problem, then print the answer
    return 0;
}
`,
    };
  }
}
