import type {Lesson} from './types';

export const notationLessons: Lesson[] = [
  {
    tools: ["binary-calculator", "hex-calculator", "ip-subnet-calculator", "base64-encode-decode"],
    id: "bytes", title: "How to read one byte in binary, hexadecimal and decimal",
    paragraphs: [
      "An artist gives you a gray color marked #B4B4B4. In this six-digit color notation the first pair gives the red component, the next green and the last blue. All three are equal, so you need to convert only one pair. What does B4 mean on a scale from 0 to 255?",
      "Start on the right. The 4 is in the ones place. The B represents eleven in the sixteens place. Multiply eleven by sixteen and add four to get 180. The order matters. The same two symbols reversed give 4B, which is four sixteens and eleven ones, or 75. Swapping the two digits would give the artist quite a different gray.",
      "Now write the byte in binary. Four binary positions hold the values eight, four, two and one. To make eleven, select eight, two and one. The resulting four digits are 1011. To make four, select just the second position, giving 0100. Put the groups together to read 10110100. The leading zero in the second group keeps the two halves lined up.",
      "You can check the whole byte without using hexadecimal at all. Write the eight place values from 128 down to one. The ones in 10110100 pick out 128, 32, 16 and 4. Adding those values returns 180. To reverse the process, divide 180 by sixteen. The quotient is eleven and the remainder is four, exactly the two digits in B4.",
      "Why are two characters enough for a byte? Each hexadecimal position has sixteen possible values. Two positions give 256 ordered pairs, just as eight independent bits give 256 patterns. One of the patterns represents zero, leaving 255 as the largest unsigned value. That last distinction explains why a count of possible values can be one larger than the greatest number shown.",
      "As a quick exercise, change B4 to B5 and then to C4. The first edit adds one to the byte. The second edit, measured from B4, adds sixteen. In binary you can see the same difference by comparing the two four-bit groups separately.",
    ],
    table: {
      caption: "A few useful landmarks in one unsigned byte",
      headers: ["Decimal","Binary, grouped into fours","Hexadecimal","Place-value check"],
      rows: [
        ["0","0000 0000","00","All positions empty"],
        ["15","0000 1111","0F","8 + 4 + 2 + 1"],
        ["16","0001 0000","10","One group of sixteen"],
        ["75","0100 1011","4B","64 + 8 + 2 + 1"],
        ["180","1011 0100","B4","128 + 32 + 16 + 4"],
        ["255","1111 1111","FF","15 × 16 + 15"],
      ],
    },
  },
  {
    tools: ["hex-calculator", "binary-calculator"],
    id: "hex-carries", title: "Why a carry can change more than one digit",
    paragraphs: [
      "Try adding one to 2FF in hexadecimal. The final F already represents fifteen, so one more unit turns it into zero and sends a carry to the next position. That position is also full. The second carry reaches the 2 and makes it a 3. The complete answer is 300 in hexadecimal, or 768 in decimal.",
      "The same pattern appears in binary when you add one to 101111. The four rightmost ones become zeros and the next position becomes one. The answer is 110000. One quick check is to subtract one from that result and watch the borrow restore all four of the trailing ones.",
    ],
  },
  {
    tools: ["url-encode-decode", "base64-encode-decode", "bandwidth-calculator"],
    id: "encoded-bytes", title: "What actually travels when a text value contains a space or an accent?",
    paragraphs: [
      "A café wants the phrase “tea & café” to survive a trip through a web form. Count the visible characters, including both spaces. There are ten. Count the UTF-8 bytes and you get eleven. The accented letter at the end takes two bytes in this particular spelling. That extra byte explains several differences you can see when you compare encodings.",
      "For a URL component, letters in the plain English alphabet can pass through unchanged. A space becomes %20 and the ampersand becomes %26. The final é uses the hexadecimal byte values C3 and A9, so you see %C3%A9. Each percent sign introduces one byte. There is no single escape for the entire word.",
      "Base64 groups the same input bytes differently. Three bytes hold 24 bits. Split those bits into four groups of six and each group selects one character from a 64-character alphabet. Eleven input bytes fill three complete groups of three and leave two bytes. With standard padding, the final encoded text occupies sixteen characters and ends with one equals sign.",
      "Which size should go into a transfer estimate? Use the byte count of the representation actually being transferred. If an export already contains the encoded text, adding an encoding allowance again counts the expansion twice. A complete file can also contain headings, quotes, separators and line breaks. Measuring one field tells you how that field changes, while the file size tells you what the complete export costs to move.",
      "For a reliable check, decode the output once and compare it with the original phrase, spaces included. A newline accidentally copied at the end changes the bytes, even if two versions look the same in a text box. A round trip checks whether the original text survived. Anyone with the same decoding rules can perform it, so keep private information out of public examples.",
    ],
    table: {
      caption: "UTF-8 text and the corresponding encoded forms",
      headers: ["Original","Bytes","URL component","Standard Base64"],
      rows: [
        ["A","1","A","QQ=="],
        ["AB","2","AB","QUI="],
        ["ABC","3","ABC","QUJD"],
        ["A+B","3","A%2BB","QStC"],
        ["café","5","caf%C3%A9","Y2Fmw6k="],
        ["tea & café","11","tea%20%26%20caf%C3%A9","dGVhICYgY2Fmw6k="],
      ],
    },
  },
  {
    tools: ["url-encode-decode"],
    id: "one-component", title: "Should I paste the entire web address into the URL encoder?",
    paragraphs: [
      "Suppose a shop has a search box and a customer enters red/blue & green. The shop wants a link with a search term and a separate page number. Put only the words from the search box into the encoder. You get red%2Fblue%20%26%20green. The slash and ampersand now belong to the search phrase. The shop can add its own question mark, equals sign and field separator when it builds the link.",
      "Encoding a complete address as a single value makes its structural punctuation part of the text too. That is useful when the address itself is the value of a field, such as a link saved in a reading list. It is a different task from entering the address into a browser. Decide what the receiving field expects before you paste.",
      "A telltale sign of an extra round of encoding is %2520 where you expected a space. The original space became %20. On the next pass the percent sign became %25 while the 2 and 0 stayed in place. Decode once to see the intermediate text. A literal product name containing the characters %20 could legitimately need that exact representation, so compare against the original entry before making a second change.",
      "An incomplete escape presents another common puzzle. The text 50% needs its percent sign encoded for use as a component. If you try to decode it as written, the final sign has no pair of hexadecimal digits after it. Choose Encode for the original phrase and Decode for the returned 50%25.",
    ],
  },
  {
    tools: ["ip-subnet-calculator"],
    id: "address-units", title: "What does the slash count?",
    paragraphs: [
      "The prefix length counts bits from the left across the entire address. In a written IPv4 address the periods divide the 32 bits into four groups of eight. A prefix of 24 therefore ends at the third period. A length of 25 uses one more bit from the last group. The remaining seven bits can represent 128 different patterns, including the all-zero pattern. This arithmetic counts address values. Assigning addresses to devices is a separate question.",
    ],
  },
  {
    tools: ["password-generator", "random-number-generator", "permutation-and-combination-calculator", "dice-roller", "love-calculator"],
    id: "checklist", title: "How much does a no-repeat rule change the number of possible outcomes?",
    paragraphs: [
      "Lay out four letter cards marked A, B, C and D. Make a two-letter label by picking one card at a time. If you put the first card back, the first position has four choices and the second also has four. You can write sixteen labels, including AA, BB, CC and DD.",
      "Leave the first card on the table instead. There are still four possible first letters, but each has only three partners. Twelve ordered labels remain. You can check the difference by crossing the four doubles off the original list. If AB and BA count as the same pair, divide the twelve ordered labels by two to get six pairs.",
      "A short list like this makes the assumptions visible. A repeated letter inside one label is different from drawing the same complete label twice in a batch. Even if every label contains two distinct letters, two independent draws can both produce AB. To require different complete labels throughout the batch, each draw would have to remove a whole label from the available set.",
    ],
    table: {
      caption: "Counting outcomes for two positions",
      headers: ["Rule","Examples","Number of possibilities"],
      rows: [
        ["Order matters and repeats are allowed","AA, AB and BA are different","16"],
        ["Order matters and letters must differ","AB and BA are different","12"],
        ["Unordered pairs of different letters","AB and BA form one pair","6"],
      ],
    },
  },
  {
    tools: ["love-calculator"],
    id: "name-game", title: "A party game with a result you can check",
    paragraphs: [
      "Write two fictional character names on separate slips of paper. Ask a friend to predict what happens to the score if you swap the slips. Finflo removes extra space at the ends of each name, changes the letters to lowercase and puts the two names in a consistent order. The swapped slips therefore lead to the same input for the scoring rule.",
      "Next, try a nickname. A single changed letter can move the score by a surprising amount because the game uses the characters in the spelling. It never asks about either person’s experiences, preferences or feelings. If a nickname scores 90 and the original scores 20, the only discovery is that the two strings led to different numbers.",
      "For a final puzzle, imagine writing down 102 different pairs of names. There are only 101 whole-number scores from zero through 100. At least two pairs must share a score, even before you know anything about the calculation. The percent symbol is part of the game’s display. It gives neither a probability of success nor a comparison with other couples.",
    ],
  },
];
