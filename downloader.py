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
with_numering = input("with numbering? (y/n): ");

resp = requests.get(BASE_URL + book + ' ' + chapter + PARAMS);

j = resp.json();

versions = j["versions"];

for version in versions:
    if version["isPrimary"] == True:
        first = version;
        break;
    

text = first["text"];
print(text);

out = {};

if with_numering == "y":
  out["name"] = book;
  out["numbering"] = True;
  out["verses"] = {};
  for i,vers in enumerate(text):    
    out["verses"][kosher(i)] = vers;

else:
  out["name"] = book;
  out["numbering"] = False;
  out["verses"] = text;

print(out);

# convert into json with verses numering
jjson = json.dumps(out);

# Save the JSON object to the file
with open(book + ' ' + chapter + '.json', 'w') as file:
    json.dump(jjson, file, indent=4) 

# save the json

