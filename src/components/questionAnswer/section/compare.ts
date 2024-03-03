export function compare(str1: string, str2: string) {
  // Split the strings into arrays of words
  const regex = /(\p{Letter}+|[\s:\.,-]+)/gu;
  const tokensA: string[] = str1.match(regex) || []
  const tokensB: string[] = str2.match(regex) || []

  function processTokens(tokens:string[]): string[] {
    return tokens.map((token) => {
      const isWord = /\w+/.test(token);
      const isSep = /[\s:\.,-]+/.test(token);
      if (isSep) {
        return token.trim()
      } else {
        return token
      }
    })
  }

  const trimmedTokens1=processTokens(tokensA)
  const trimmedTokens2=processTokens(tokensB)

  // Iterate through the words in the first array
  function matches(tokens1: string[], tokens2: string[]): number[] {
    // Initialize the results array with 0s
    // const matches = new Array(tokens1.length).fill(0)
    // Use reduce to iterate and accumulate results in a new array
    return tokens1.reduce((acc, token, index) => {
      // Find the index of the first match in the second array
      const indexInTokens2 = tokens2 ? tokens2.indexOf(token) : -1;

      if (indexInTokens2 !== -1) {
        // Mark the current word as a match
        acc[index] = 1;

        // Check subsequent words for consecutive matches
        let f = index + 1; // Next position in tokens1
        let s = indexInTokens2 + 1; // Next position in tokens2

        while (
          f < tokens1.length &&
          s < tokens2.length &&
          tokens1[f] === tokens2[s]
        ) {
          acc[f] = 1;
          f++;
          s++;
        } 
      } else {
        // If no match found, ensure the default value is 0
        acc[index] = acc[index] || 0;
      }

      return acc;
    }, new Array(tokens1.length).fill(0)); // Initialize the accumulator array with 0s
  }

  return matches(trimmedTokens1,trimmedTokens2)
  
}