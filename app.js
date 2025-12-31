// // Question No:1 Lowercase Name: Write a function that takes a name as input and returns it all in lowercase.
function lcase(name){
    return name.toLowerCase();
}
let fresult = lcase("SUMEERA ANWAR IS CUTE.")
console.log(fresult);


// Question No:2 Convert a given string into uppercase to simulate shouting. Example: "hello" → "HELLO".
let change = "hello";
console.log(change.toUpperCase());

// Question No:3 Given a string, return the number of characters in it.
function countcharacter(str){
    return str.length;
}
console.log(countcharacter("Sumeera Anwar is cute."));


// Question No:4 Write a function that returns the first character of a string using charAt().
function getcharacter(str){
    return str.charAt(3);
}
console.log(getcharacter("sumeera anwar is cute."));

// Question No:5 Return the last character of any string using .charAt() and .length.
function lastcharacter(str){
    return str.charAt(str.length - 1);
}
console.log((lastcharacter("Minahil is cute.")));

// Question No:6 Given a sentence, find the position (index) of the word "apple" using indexOf.
let sentence = "My name is Sumeera Anwar.";
let findex = sentence.indexOf(",");
console.log(findex);

// Question No:7 Use slice() and indexOf() to extract the first word from a sentence.
let sentences = "I a'm from Pakistan. I am done my graduation from UOB.";
let indexfind = sentences.indexOf("graduation");
let extract = sentences.slice(3, indexfind);
console.log(extract);


// Question No:8 Replace the word "bad" with "good" in a given sentence using replace().
let rword = "You are a bad girl.";
let repalceword = rword.replace("bad", "good");
console.log(repalceword);


// Question No:9 Replace all occurrences of vowels in a string with "*" using replaceAll().
let allreplace = "Please change your attitude."
let changeposition = allreplace.replaceAll(/[aeiou]/gi, "*");
console.log(changeposition);

// Question No:10 Convert a sentence into an array of words using split(" ").
let convert = "Sentence change into an array.";
let changing = convert.split(" ");
console.log(changing);

// Question No:11 Capitalize only the first letter of a given word.
let word = "sumeera anwar";
let capitalizeword = word.charAt(0).toUpperCase() + word.slice(1);
console.log(capitalizeword);

// Question No:12 Write a function that returns the second word of a sentence using split().
function sword(second){
    let word= second.split(" ");
    return word[1];
}
let takesentence =sword("I love Pakistan.");
console.log(takesentence);

// Question No:13 Replace all instances of a bad word like "dumb" in a string with "****".
let wordreplace = "You are a dumb girl.";
let replaceinstances = wordreplace.replaceAll("dumb","****");
console.log(replaceinstances);

// Question No:14 Use .split() and .length to count how many words are in a sentence.
let data = "I Love Quetta Pakistan because i live in.";
let splitdata = data.split(" ");
let lengthdata = splitdata.length;
console.log(lengthdata);

// Question No:15 Return true if a specific word (e.g., "cat") exists in a string using indexOf.
let pet = "My cat name is rubby.";
let words = "cat";
let findindex = pet.indexOf(words) !== -1;
console.log(findindex);


// Question No:16 Given an email address, extract and return the domain name (everything after @).
let email = "sumeeraanwar805@gmail.com";
let extractdomain = email.split("@")[1];
console.log(extractdomain);

// Question No:17 Given a sentence, split it into words, reverse the array, and join it back into a string.
let datasentence = "My name is Sumeera Anwar. I am from Quetta.";
let splitsentence = datasentence.split(" ").reverse().join(" ");
console.log(splitsentence);


// Question No:18 Write a function that checks if a word is the same when reversed (ignore case).

function wordcheck(word){
    let casecheck = word.toLowerCase();
    let reverseword = casecheck.split("").reverse().join("");
    return casecheck === reverseword;
}
console.log(wordcheck("LeveL"));
console.log(wordcheck("Cat"));
console.log(wordcheck("Dead"));
console.log(wordcheck("saas"));
console.log(wordcheck("nana"));
console.log(wordcheck("naan"));


// Questionn No:19 Count how many vowels are in a given string using a loop and charAt.
let vowelsdata = "I love Pakistan. I live in Quetta.My father name is Muhammad Anwar.";
let vowels = "aeiouAEIOU";
let counting = 0;
for(let i =0 ; i < vowelsdata.length ; i++){
    let characters = vowelsdata.charAt(i);
    if(vowels.indexOf(characters) !== -1){
        counting++
    }
}
console.log("Total number of Vowels:" + " " + counting);


// Question No:20 Convert a string to alternating case (e.g., "hello" → "HeLlO").
let alterword = "hello , sumeera, tahira , result";
let output = "";
for(let i=0; i < alterword.length; i++){
    if(i % 2 === 0){
        output += alterword[i].toUpperCase();
    }else {
        output += alterword[i].toLowerCase();
    }
}
console.log(output);

// Question No:21 Convert a full sentence so that the first letter of each word is capitalized.
let capsentence = "my mother is my strength. i am very happy with my family."
let resultshow = "";
let splitword = capsentence.split(" ");
for(let i =0; i < splitword.length; i++){
    let firstword = splitword[i].charAt(0).toUpperCase();
    let allfirstword = splitword[i].slice(1).toLowerCase();
    resultshow += firstword + allfirstword + " ";

}
console.log(resultshow);

// Question No:22 Given a sentence, remove any repeated words (case-insensitive).
let insensitivecase = "My family family is my my strength.";
let insensitiveword = insensitivecase.split(" ");
let insensitiveresult = [];

for(let i=0; i < insensitiveword.length; i++){
    let Lowerword = insensitiveword[i].toLowerCase();
    let alreadyexist = false;

    for(let j=0; j < insensitiveresult.length; j++){
        if(insensitiveresult[j].toLowerCase() === Lowerword){
            alreadyexist = true;
            break;
        }
    }
    if(!alreadyexist){
        insensitiveresult.push(insensitiveword[i]);
    }
}
console.log(insensitiveresult.join(" "));

// Question No:23 Convert an email like john.doe@example.com to j***@example.com.
let emailchange = "john.doe@example.com";
let seprate = emailchange.split("@");
// console.log(seprate);
let username = seprate[0];
let changeemail = seprate[1];
// first letter of username
let firstletter = username.charAt(0);
// add 3 star
let convertemail = firstletter + "***@" + changeemail;
console.log(convertemail);

// Question No:24 Return the word that appears most frequently in a paragraph.
let para = "My mother is my strenth because she always stand for me i love me.";
let wordss = para.toLowerCase().split(" ");
let maxcount =0;
let mostrepeated = "";
for (let i=0; i < wordss.length; i++){
    let currentword = wordss[i];
    let count = 0;

    for(let j=0; j < wordss.length; j++){
        if(wordss[j] === currentword){
            count++;
        }
    }

    if (count > maxcount){
        maxcount = count;
        mostrepeated = currentword;
    }
}
console.log("Most repeated words:" + " " + mostrepeated);

// Question No:25 Given John Ronald Reuel Tolkien, return J.R.R.T. using split, charAt, and toUpperCase.
let myname = "John Ronaldo Reuel Tolkien";
let splitmyname = myname.split(" ");
let sepratemyname = "";

for(let i=0; i < splitmyname.length; i++){
    let firstletter = splitmyname[i].charAt(0).toUpperCase();
    sepratemyname += firstletter + ".";
}
console.log(sepratemyname);


// Question No:26 Write a function that checks whether two strings are anagrams (same letters, different order). 
function anagrams(str1, str2){
    str1 = str1.toLowerCase();
    str2 = str2.toLowerCase();

    if(str1.length !== str2.length){
        return  false;
    }

    let strsorted1 = str1.split("").sort().join("");
    let strsorted2 = str2.split("").sort().join("");

    return strsorted1 === strsorted2;
}


console.log(anagrams("hello", "Pakistan"));
console.log(anagrams("Hello", "World"));
console.log(anagrams("Listen", "World"));
console.log(anagrams("Losten", "Silent"));

// Question No:27 Return all indices where a specific word occurs in a string (case-insensitive).
let para1 = "Sumeera anwar is a Daughter of Muhammad Anwar. Because daughter is a blessing of Allah.";
let specificword = "Daughter";
let lowercasepara = para1.toLowerCase();
let lowercaseword = specificword.toLowerCase();

let arraypara =[];


for(let i = 0; i < lowercasepara.length; i++){
    if(lowercasepara.slice(i, i + lowercaseword.length)=== lowercaseword){
        arraypara.push(i)
    }
}
console.log(arraypara);

// Question No:28 Given a sentence, reverse each word individually but keep them in the same order.
let splitsentences = "Sumeera is a good girl.";
let splitsent = splitsentences.split(" ");
let reversesent = splitsent.map(word =>word .split("").reverse().join(""));
let backjoin = reversesent.join(" ");
console.log(backjoin);


// Question No:29 Break a sentence into lines of a given character limit, wrapping on spaces (not in the middle of a word).
function wrapsentence(sentence,limit){
    let wordssplit = sentence.split(" ");
    let lines = [];
    let currentlines ="";

    for(let i = 0; i < wordssplit.length; i++){
        let word = wordssplit[i];
        if((currentlines + (currentlines ? " " : "") + word).length <+ limit){
            currentlines += (currentlines ? " " : "")+ word;
        }else {
            lines.push(currentlines);
            currentlines = word;
        }
    }
    if(currentlines) lines.push(currentlines);
    return lines;
}
let textwrpa = "My name is sumeera anwar i am from Quetta. Quetta is a very beautiful place in pakistan.";
let wrapped = wrapsentence(textwrpa, 20);
console.log(wrapped.join("\n"));

// Question No:30 Find and return the longest word in a sentence.
let longsentence = "Sumeeraaaaaa is a very bad programmer";
let longword = longsentence.split(" ");
let longest = "";
for(let i= 0; i < longword.length; i++){
    if(longword[i].length > longest.length){
        longest = longword[i]
    }
}
console.log(longest);

// Question No:31 Given a list of bad words, replace each with "***" in a paragraph using replaceAll and a loop.
let badsentence = "sumeera is a bad girl. She is so ugly.";
let badwords = ["bad", "ugly"];
for(let i=0; i < badwords.length; i++){
    badsentence = badsentence.replaceAll(badwords[i], "****");
}
console.log(badsentence);


// Question No:32  Detect Repeated Characters
// Return all characters that appear more than once in a string.
let str3 = "sumeeraa";
let dublicatarray = [];
let checkarray = [];
for(let i=0; i < str3.length; i++){
    let counter =0;

    if(checkarray.includes(str3[i])) continue;

    for(let j=0; j < str3.length; j++){
        if(str3[i] === str3[j]){
            counter++;
        }
    }
    if(counter > 1){
        dublicatarray.push(str3[i]);
    }
    checkarray.push(str3[i]);
}
console.log(dublicatarray);

// Question No:33 Compress Repeating Characters
// Convert "aaabbbcc" to "a3b3c2".
let str4 = "aaabbbcc";
let Compress ="";
let repeatedcount = 1;

for(let i=0; i < str4.length; i++){
    if(str4[i] === str4[i + 1]){
        repeatedcount++;
    } else {
        Compress += str4[i] + repeatedcount;
        repeatedcount = 1
    }
}
console.log(Compress);


// Question No:34 Check Password Strength
// Create a function that checks if a password string meets criteria (min 8 chars, contains number, uppercase, lowercase).

function passwordchecker(password){
    if(password.length  < 8){
        return "Password is too short it is not exceptable."
    }
    if(!/[0-9]/.test(password)){
        return "Password must be contain a number";
    }
    if(!/[A-Z]/.test(password)){
        return "password must be contain uppercase letter";
    }
    if(!/[a-z]/.test(password)){
        return "password must be contain lowercase letter";
    }
    return "Password is strong or password is valid";

}
console.log(passwordchecker("Hello world"));
console.log(passwordchecker("83638767gh"));
console.log(passwordchecker("hgr58g"));

// Question No:35 Extract Hashtags
// From a social media post, extract all words starting with #.

let socialmediapost = "#Failure will never #overtake me if my #determination to #succeed is #strong enough.";
let Hashtags = socialmediapost.match(/#[a-zA-Z0-9_]+/g);
console.log(Hashtags);

// Question No: 36 CamelCase Converter
// Convert a sentence like "make this camel case" to "makeThisCamelCase".
let camalsentence = "Sumeera is a good girl";
let camelword = camalsentence.split(" ");
let camalcase = camelword[0];

for(let i =1 ; i < camelword.length; i++){
    camalcase += camelword[i][0].toUpperCase() + camelword[i] . slice(1);
}
console.log(camalcase);

// Question No:37 Parse CSV Line
// Given a CSV string like "name,age,email", return an array of values.
let  CSVlines = "name,age,email";
let returnarray = CSVlines.split(",");
console.log(returnarray);


// Question No:38 Custom Split Without Using split()
// Write a function that splits a string by a space character without using .split().
function customsplitfunc(string){
    let splitarray =[];
    let splitwords ="";

    for(let i=0; i < string.length; i++){
        if(string[i] === " "){
            if(splitwords !== ""){
                splitarray.push(splitwords);
                splitwords = "";
            }
        }else {
            splitwords += string[i];
        }
    }
    if(splitwords !== ""){
        splitarray.push(splitwords);
    }
    return splitarray;
}
let nosplitsentence = "Sumeera is a bad girl";
console.log(customsplitfunc(nosplitsentence));



// Question No:39 Format Phone Number
// Given a 10-digit string like "1234567890", return it in the format (123) 456-7890.

let phoneno = "1234567890";
let formatphoneno = "(" +  phoneno[0] + phoneno[1] +phoneno[2] +")" + " "+phoneno[3] +phoneno[4]+phoneno[5]+ "-" + phoneno[6] +phoneno[7] +phoneno[8] + phoneno[9];

console.log(formatphoneno);

// Question  no:40 Detect Palindromes in Sentence
// Return all palindromic words in a sentence (e.g., "madam is at civic center" →// ["madam", "civic"]).

let Palindromessent = "madam is at civic center";
let palindromicword = Palindromessent.split(" ");
let Palindromes = [];

for(let i = 0; i < palindromicword.length; i++){
    let word = palindromicword[i];
    let reversed = word.split("").reverse().join("");

    if(word === reversed){
        Palindromes.push(word)
    }
}
console.log(Palindromes);









