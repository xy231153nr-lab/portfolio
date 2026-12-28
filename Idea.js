//Get JSON data to present cards on the idea board in HTML and similar
async function ParseJson()
{
  await fetch(Ideas.json);
}
function DrawCards()
{
  arr[][];
  char HTMLCont[];
  document.getElementById(span).innerHTML=HTMLCont;
}
function redraw(bool PresentAll;)
{
  if(PresentAll)
  {
    ParseJson();
    DrawCards();
  }
  else
  {
    ParseJson();
    if(/*idk what i would have to check to present just the presentable ones*/true)
    {
      DrawCards();
    }
  }
}
