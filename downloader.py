import requests;
import json;



def parseIntoHebrew(number):
  # def zeroHelper():
  #   return number % 10 != 0
  hebrewCharacters = [
  'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י',
  'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר',
  'ש', 'ת'
];


  if number <= 0:
     return '';

  number += 1; 

  if number < 10 and number > 0:    
    return hebrewCharacters[number -1];
  elif number < 100:
    return hebrewCharacters[(number // 10) + 9] + parseIntoHebrew(number - (number // 10) * 10);
  else:
    if number >= 400:
       return 'ת' + parseIntoHebrew(number - 400);
    if number >= 300:
       return 'ש' + parseIntoHebrew(number - 300);
    if number >= 200:
       return 'ר' + parseIntoHebrew(number - 200);
    if number >= 100:
       return 'ק' + parseIntoHebrew(number - 100);
  return '';
 
def kosher(number):
  if number == 15:
      return 'טו';
  if number == 16:
      return 'טז';
  return parseIntoHebrew(number);

BASE_URL = "https://www.sefaria.org/api/v3/texts/";
PARAMS = "?return_format=text_only";



book = input("enter the book name: ");
chapter = input("enter the chapter number: ");
with_numering = (input("with numbering? (y/n): ") == 'y');

resp = requests.get(BASE_URL + book + ' ' + chapter + PARAMS);

j = resp.json();

versions = j["versions"];

for version in versions:
    if version["isPrimary"] == True:
        first = version;
        break;
    

text = first["text"];
print(text);

def parseIntoHebrew(number) -> str:  
  hebrewCharacters = [
  'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י',
  'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר',
  'ש', 'ת'
  ];
  def insideLoop(number):
    if number < 0:
       return '';
    
    if number < 10:
      return hebrewCharacters[number];
    elif number < 100:
      return hebrewCharacters[((number // 10) % 10) + 8] + insideLoop(number - ((number // 10) * 10));
    elif number >= 400:
      return hebrewCharacters[-1] + insideLoop(number - 400);
    elif number >= 300:
       return hebrewCharacters[-2] + insideLoop(number - 300);
    elif number >= 200:
       return hebrewCharacters[-3] + insideLoop(number - 200);
    elif number >= 100:
       return hebrewCharacters[-4] + insideLoop(number - 100);
    else:
       '';

  if number == 15:
    return 'טו';
  elif number == 16:
      return 'טז';
  else:
    return insideLoop(number);


def parseIntoDict(verses : list) -> json:
  out = {};
  
  for i,vers in enumerate(text):
    print(i,vers);
    out[parseIntoHebrew(i)]  = vers;

  return json.dumps(out, indent=4);

   
out = {};
out["name"] =  book + ' ' + chapter;
out["with_numering"] = with_numering;
 
out["verses"] =  parseIntoDict(text) if with_numering == True else text;

print(out);


js = json.dumps(out, indent=4);
# print to user

# save the json
open((__file__.split('.')[0]).replace('downloader', '\\src\\assets\\' +  ' ' + book + ' ' + chapter + '.json'), 'w').write(js);



