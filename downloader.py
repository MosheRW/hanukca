import requests;
import json;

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


# for vers in text:


# convert into json with verses numering

# print to user

# save the json


hebrewCharacters = [
  'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י',
  'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר',
  'ש', 'ת'
];

def parseIntoHebrew(number):  
  len(number) < ;
  if number < 10:
    return hebrewCharacters[number -1];
  else:
    return hebrewCharacters[number // 10] + hebrewCharacters[number % 10];