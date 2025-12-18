const intro = document.getElementsByClassName("intro")[0];

const text = document.getElementById("text");
const vision = document.getElementById("vision");
const goals = document.getElementById("goals");
const zurag1 = document.getElementById("zurag1");
const zurag2 = document.getElementById("zurag2");
const zurag3 = document.getElementById("zurag3");

const data = [
  {
    img: "zurag/A-Gentle-Introduction-to-the-Random-Walk-for-Times-Series-Forecasting-with-Python.jpg",
    title: "HISTORY",
    text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex, quam.",
  },
  {
    img: "zurag/random-fun-hand-drawn-doodle-pattern-background_1048-19869.avif",
    title: "VISION",
    text: "Vision text: dsfadfasfd.",
  },
  {
    img: "zurag/random.jpg",
    title: "GOALS",
    text: "Goals text : dfhaodipoj doijfalkdfkjand jkhd fjkadhfklaj h.",
  },
];

const diplayContent = (value) => {
  const selectedContent = data.find((element) => element.title == value);
  console.log(selectedContent);

  intro.innerHTML = `
     <div class="zurag">
           <div id="zurag1"><img src="${selectedContent.img}" alt=""></div>
          
        </div>

      <div>
        <div class="buttons">
          <button onclick="diplayContent('HISTORY')">HISTORY</button>
          <button onclick="diplayContent('VISION')">VISION</button>
          <button onclick="diplayContent('GOALS')">GOALS</button>
         
        </div>
        <div id="text" class="">
          <h5>${selectedContent.title}</h5>
          <p">
            ${selectedContent.text}
          </p>
        </div>
    
    `;
};
