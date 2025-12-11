export type Question = { id:number; text:string; options:string[]; correctIndex:number; };
export const QUESTIONS: Question[] = [
  { id:1, text:"What sound does a cat make?", options:["Bhau-Bhau","Meow-Meow","Oink-Oink","Moo"], correctIndex:1 },
  { id:2, text:"What would you probably find in your fridge?", options:["Shoes","Ice Cream","Books","Moo"], correctIndex:1 },
  { id:3, text:"What color are bananas?", options:["Blue","Yellow","Red","Green"], correctIndex:1 },
  { id:4, text:"How many stars are in the sky?", options:["Two","Infinite","One Hundred","Many"], correctIndex:1 },
];
