(() => {
const root = document.getElementById("music");
if (!root) return;
const artists = [["JVKE", ["golden hour", "her", "this is what winter feels like", "this is what love feels like", "this is what falling in love feels like", "this is what heartbreak feels like", "this is what sadness feels like", "this is what autumn feels like"]], ["CORTIS", ["REDRED", "GO!", "FaSHioN", "ACAI", "TNT"]], ["The Neighbourhood", ["Sweater Weather", "Reflections", "Softcore", "Daddy Issues", "You Get Me So High", "A Little Death", "Nervous"]], ["JENNIE", ["like JENNIE", "Love Hangover", "Mantra", "with the IE (way up)", "Handlebars", "ExtraL", "Seoul City", "twin", "Starlight", "start a war"]], ["Shawn Mendes", ["Treat You Better", "There's Nothing Holdin' Me Back", "Stitches", "Señorita", "Mercy"]], ["The Weeknd", ["Blinding Lights", "Starboy", "Save Your Tears", "Die For You", "The Hills", "Call Out My Name"]], ["ROSÉ", ["APT.", "toxic till the end", "number one girl", "drinks or coffee", "3am", "stay a little longer"]], ["LISA", ["LALISA", "MONEY", "ROCKSTAR", "New Woman", "Moonlit Floor (Kiss Me)", "Born Again"]]];
const colors = ["#E4B0BA","#A8BE91","#B7B1CA","#E4B0BA","#D4C0A1","#C5A2A6","#E6C3D0","#B8B4D1"];
let artist = 0, song = 0;
const buttons = [...root.querySelectorAll("[data-artist]")];
const pad = n => String(n).padStart(2,"0");
function render() {
 const [name, tracks] = artists[artist];
 const title = tracks[song];
 root.querySelector("#music-track").textContent = title;
 root.querySelector("#music-artist").textContent = name;
 root.querySelector("#music-count").textContent = `${gardenT("NOW SELECTED")} · ${pad(song+1)} / ${pad(tracks.length)}`;
 root.querySelector("#music-listen").href = "https://open.spotify.com/search/" + encodeURIComponent(name + " " + title);
 root.style.setProperty("--record-label",colors[artist]);
 buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===artist)));
}
buttons.forEach((button,i)=>button.addEventListener("click",()=>{artist=i;song=0;render();}));
root.querySelector("#music-prev").addEventListener("click",()=>{song=(song+artists[artist][1].length-1)%artists[artist][1].length;render();});
root.querySelector("#music-next").addEventListener("click",()=>{song=(song+1)%artists[artist][1].length;render();});
render();
})();