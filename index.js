// 1. find a pivot in array such that sum of left array is equal to sum of right array
// eg: 1 4 2 5 0 ans=2 is pivot
// eg : 2 3 4 1 5 4  ans=1 is pivot

function findPivot(arr) {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    let leftSum = 0;
    for (let j = i - 1; j >= 0; j--) {
      leftSum = leftSum + arr[j];
    }
    let rightSum = 0;
    for (let k = i + 1; k < n; k++) {
      rightSum = rightSum + arr[k];
    }
    if (leftSum === rightSum) {
      console.log(arr[i], "is pivot");
    }
  }
}
findPivot([1, 4, 4, 3, 5, 4]);

// 2 reverse a string
let str = "hello developer";
function rev(str) {
  let newS = "";
  //    return str.split('').reverse().join("")
  for (let i = str.length - 1; i >= 0; i--) {
    newS = newS + str[i];
  }
  return newS;
}
console.log(rev(str));

//3 find a factorial of a number
function fact(n) {
  let f = 1;
  for (let i = n; i > 0; i--) {
    f = f * i;
  }
  return f;
}
console.log(fact(5));

//4 check if String is palindrom or not
function palindrom(str) {
  str = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  // So [^a-zA-Z0-9] → any character that is NOT a letter or digit.
  //replaces every non-alphanumeric character with an empty string ('').
  let rev = str.split("").reverse().join("");
  if (str === rev) {
    return true;
  }
  return false;
}
console.log(palindrom("anjJNA"));

// 5 find fibbonacci sequence
function fibbo(n) {
  let a = 0;
  let b = 1;
  let c = a + b;
  console.log(a);
  console.log(b);

  for (let i = 2; i < n; i++) {
    console.log(c);
    a = b;
    b = c;
    c = a + b;
  }
}
fibbo(8);

// 6. find a missing number in a array
let arr = [1, 2, 3, 5];
function missing(arr) {
  let n = arr.length + 1;
  let expectedsum = (n * (n + 1)) / 2;
  let actualsum = arr.reduce((sum, i) => sum + i, 0);
  return expectedsum - actualsum;
}
console.log(missing(arr));

// 7. remove duplicate from a string
function removeDuplicate(str) {
  // let newArr = [...new Set(str)].join("");
  // console.log(newArr)
  let newstr = "";
  let seen = {};
  for (let item of str) {
    if (!seen[item]) {
      newstr = newstr + item;
      seen[item] = true;
    }
  }
  console.log(newstr);
}
removeDuplicate("helllooo");

// 8. first non-repeated character
function firstNonRepeate(str) {
  let charcount = {};
  for (let item of str) {
    charcount[item] = (charcount[item] || 0) + 1;
  }
  for (let item of str) {
    if (charcount[item] === 1) {
      return item;
    }
  }
}
console.log(firstNonRepeate("aacheljdj"));

// 9. find frequency or occurence of each string

function frequency(str) {
  let charcount = {};
  for (let item of str) {
    charcount[item] = (charcount[item] || 0) + 1;
  }
  return charcount;
}
console.log(frequency("hheelloo cuutiieee"));

// 10. reverse words in sentence
function reverseWord(str) {
  //  return str.split(" ").reverse().join(" ")
  let newStr = "";
  let word = [];
  for (let item of str) {
    if (item === " ") {
      word.unshift(newStr);
      newStr = "";
    } else {
      newStr += item;
    }
  }
  word.unshift(newStr);
  return word.join(" ");
}
console.log(reverseWord("hello world"));

// 11. check if two strings are anagram string
// condition for anagram
// Same Length ,Same Characters with Same Frequency, Case-insensitive (usually), Ignore Spaces and Punctuation (optional)
function anagram(str1, str2) {
  str1 = str1.replace(/\s/g, "").toLowerCase();
  str2 = str2.replace(/\s/g, "").toLowerCase();

  // return str1.split("").sort().join("")===str2.split("").sort().join("")
  let charcount = {};
  if (str1.length !== str2.length) return false;

  for (let item of str1) {
    charcount[item] = (charcount[item] || 0) + 1;
  }
  for (let item of str2) {
    if (!charcount[item]) return false;
    charcount[item]--;
  }
  return true;
}
console.log(anagram("hello", "llohe"));

// 12. most frequent character
function highFrequency(str) {
  let charcount = {};
  let highcount = 0;
  let highchar = "";
  for (let char of str) {
    charcount[char] = (charcount[char] || 0) + 1;
    if (charcount[char] > highcount) {
      highcount = charcount[char];
      highchar = char;
    }
  }

  return highchar;
}
console.log(highFrequency("hellloooo"));

// 13. find all possible substring
function substr(str) {
  let subarr = [];
  for (let i = 0; i < str.length; i++) {
    for (let j = i + 1; j <= str.length; j++) {
      subarr.push(str.slice(i, j));
    }
  }
  return subarr;
}
console.log(substr("helo"));

// 14. check if a string is a rotation of another string
function rotate(str1, str2) {
  if (str1.length !== str2.length) return false;
  return (str1 + str1).includes(str2);
}
console.log(rotate("hello", "elloh"));

// 15. remove all white spaces from string
function removeWhiteSpaces(str) {
  //  return str.replace(/\s/g,"")
  //  return str.split(" ").join("")
  return [...str].filter((char) => char != " ").join("");
}
console.log(removeWhiteSpaces("hello  bunny!  how are youuu"));

// 16. convert a string into a character array
function strToChar(str) {
  // return str.split("")
  // return [...str]
  // return Array.from(str)
  let arr = [];
  for (let char of str) {
    arr.push(char);
  }
  return arr;
}
console.log(strToChar("hellloo dear"));

// 17. replaces url with %20
function replaceUrl(str) {
  return str.replace(/\s/g, "%20");
}
console.log(replaceUrl("hello  how are you"));

//  18. convert a sentence into acronym
function acronym(str) {
  return str
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}
console.log(acronym("world health organization"));

// 19. check if the string contain only digits
function containDigit(str) {
  //  return /^\d+$/.test(str)
  return [...str].every((char) => char >= 0 && char <= 9);
}
console.log(containDigit("64646"));

// 20. find number of words in the string
function words(str) {
  let count = 0;
 str.trim().split(/\s+/).map(()=>count++)
  
  return count;
}
console.log(words("hello anjali how are you doing"));

// 21. remove a given character from string 
function removeChar(str,char){
  let newStr=""
  for(let i=0;i<str.length;i++){
    if(str[i]!==char){
       newStr+=str[i];
    }
  }
  return newStr

}
console.log(removeChar("string" , "t"))

// 22. find a shortest word in the string 
 function shortest(str){
    
 return str.split(" ").reduce((current,shortest)=>{
   return current.length < shortest.length ? current:shortest
  })


 }
console.log( shortest("hello developers! let's hustle"))

// 23. count vowels in string 
 function vowelCount(str){
   str=str.toLowerCase();
   let vowel=['a','e','i','o','u'];
   let count=0;
   for(let char of str){
    if(vowel.includes(char)){
      count++;
    }
   }
   return count;

 }
console.log( vowelCount("anjalliiiiiee"))

// 24. find maximum number in array 
function maxNum(arr){

  let max=arr[0]
  for(let num of arr){
    if(num>max){
      max=num;
    }
  }
  return max;
}
console.log(maxNum([32,54,22,11,84]))

// 25. check if number is prime 
function isPrime(num){
   for(let i=2;i<num/2;i++){
      if(num%i==0){
        return false;
      }
   }
   return true;
}
console.log(isPrime(17))
 
// 26. remove duplicate from Array
function removeDuplicate(arr){
  //  return  new Set(arr)
  let newArr=[];
let seen={}
  for(let num of arr){
   if(!seen[num]){
    newArr.push(num)
    seen[num]=true;
   }
  
  }
  return newArr
}
console.log(removeDuplicate([12,34,32,12,45,43,32]))

// 27. capitalize first letter of each word 
function capitalize(str){
  return str.split(" ").map((word)=> word[0].toUpperCase()+ word.slice(1)).join(" ")
}
console.log(capitalize("hello anjali chauhan! how are you"))

// 28. sum of array element 
function sum(arr){
  //  return  arr.reduce((accum,current)=> accum+=current,0)
  let sum=0; 
  //  arr.map((num)=> {
  //    sum=sum+num;
  //  }) 

   for(let num of arr){
    sum+=num;
   }
      return sum

}
console.log(sum([2,3,4,5,6]))