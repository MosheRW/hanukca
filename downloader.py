import requests;
import json;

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
    
    if number <= 10:
      return hebrewCharacters[number];
    elif number < 100:
      return hebrewCharacters[((number // 10) % 10) + 10] + insideLoop(number - ((number // 10) * 10));
    elif number >= 400:
      return hebrewCharacters[(number // 400) + 19] + insideLoop(number - ((number // 400) * 400));
    elif number >= 300:
       return hebrewCharacters[(number // 300) + 19] + insideLoop(number - ((number // 300) * 300));
    elif number >= 200:
       return hebrewCharacters[(number // 200) + 19] + insideLoop(number - ((number // 200) * 200));
    elif number >= 100:
       return hebrewCharacters[(number // 100) + 19] + insideLoop(number - ((number // 100) * 100));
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
open(book + ' ' + chapter + '.json', 'w').write(js);



# with open("sample.json", "w") as outfile:
#     json.dump(out, outfile);

