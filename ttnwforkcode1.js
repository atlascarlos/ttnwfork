if(!campaignTrail_temp.loaded1){
campaignTrail_temp.global_parameter_json = [
    {
        "model": "campaign_trail.global_parameter",
        "pk": 1,
        "fields": {
            "vote_variable": 1.125,
            "max_swing": 0.07,
            "start_point": 0.94,
            "candidate_issue_weight": 10,
            "running_mate_issue_weight": 3,
            "issue_stance_1_max": -0.71,
            "issue_stance_2_max": -0.3,
            "issue_stance_3_max": -0.125,
            "issue_stance_4_max": 0.125,
            "issue_stance_5_max": 0.3,
            "issue_stance_6_max": 0.71,
            "global_variance": 0.01,
            "state_variance": 0.005,
            "question_count": 30,
            "default_map_color_hex": "#C9C9C9",
            "no_state_map_color_hex": "#999999"
        }
    }
]

campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 4,
        "fields": {
            "year": 1972,
            "display_year": "1972",
            "site_description": "<style>  .use-bahnschrift {    font-family: \"Bahnschrift SemiBold\", \"Bahnschrift\", sans-serif;    font-weight: normal;  }</style>𝗧𝗵𝗶𝗻𝗴𝘀 𝗧𝗵𝗮𝘁 𝗡𝗲𝘃𝗲𝗿 𝗪𝗲𝗿𝗲<br><b><small>Prologue</small></b><br><br>This is a story.<br>This is a story about the leading characters of Midcentury American life. It is not events as they happened. It is about an America that lived through the Summer of '68, the violence of Vietnam, and the mismanagement of Johnson. It is one where people could tell themselves that the embers of liberal optimism still burned, that America's children need not perish at home and abroad. It is a story about Robert Kennedy.<br><br>He believed he understood what America—the real America—cried out for. He understood that the people had been abandoned by a White House more invested in intra-party machinations than the burdens of war. Kennedy dreamed of a better tomorrow. He sided with love over hate, with peace over war. He would fight not for the few but We the People. And with his victory over the doubters, he would demonstrate the American Dream could still triumph.<br><br>This is the truth as he believed it to be. It is the story he told with absolute devotion. We are nothing without stories and, so, we invite you to believe as he did. If only for a moment, we ask that you believe in things that never were.",
            "summary": "<p>⠀⠀⠀⠀A stage divided into two halves, joined by the suggestion of marble columns. The scene is nonrealistic, exaggerated. The lighting is dim and poetic. Images of chaos and uncertainty are projected onto the performers as two scenes play out simultaneously.<br><br>⠀⠀⠀⠀At stage left stands <b style=\"text-shadow: -2px 2px 6px rgba(187, 49, 30, 1); font-size: 14px;\">Bobby Kennedy</b> surrounded by the trappings of power—an American flag, a desk, a red telephone. It is minimalist. Hollow. He does not face the audience but instead a large painting of John F. Kennedy. As he stares, his phone begins to flash. He does not move to answer.<br><br>⠀⠀⠀⠀On the right side of the stage sits <b style=\"text-shadow: -2px 2px 6px rgba(44, 161, 213, 1); font-size: 14px;\">Rogers Morton</b>, RNC Chairman, a symbol of decline. His leather-backed chair is worn. His black rotary phone chipped. Overhead are a set of faded paintings—Lincoln. Roosevelt. Eisenhower. An empty space is left for a successor who never came. Morton’s head is in his hands. When his phone begins to ring, he appears paralyzed.<br><br>The images intensify. The phones screech. Now impossible to ignore, the two men move to answer.<br><br></p>",
            "image_url": "https://i.imgur.com/tbKq0P2.gif",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://i.imgur.com/7HAVxcn.gif",
            "recommended_reading": "<div id=\\\"tab-select\\\" style=\\\"width: 100%;height: 49px;border: 0;display: flex;justify-content: center;margin-bottom:1em;\\\"></div>",
            "has_visits": 1,
            "no_electoral_majority_image": "../static/images/2012-no-majority.jpg"
        }
    }
]

campaignTrail_temp.difficulty_level_json = JSON.parse("[{\"model\": \"campaign_trail.difficulty_level\", \"pk\": 1, \"fields\": {\"name\": \"Beginner\", \"multiplier\": 1.05}}, {\"model\": \"campaign_trail.difficulty_level\", \"pk\": 2, \"fields\": {\"name\": \"Normal\", \"multiplier\": 0.97}}, {\"model\": \"campaign_trail.difficulty_level\", \"pk\": 3, \"fields\": {\"name\": \"Difficult\", \"multiplier\": 0.92}}, {\"model\": \"campaign_trail.difficulty_level\", \"pk\": 4, \"fields\": {\"name\": \"Challenge\", \"multiplier\": 0.90}}]");

document.getElementById("inner_window_1").children[0].innerHTML = `<h3 style=\"color:#BB311C;\">𝗧𝗵𝗶𝗻𝗴𝘀 𝗧𝗵𝗮𝘁 𝗡𝗲𝘃𝗲𝗿 𝗪𝗲𝗿𝗲</h3>`
document.getElementById("inner_window_1").children[1].style.marginLeft = "-20px";
document.getElementById("inner_window_1").children[1].style.width = "calc(100% + -40px)"; // Adjust the value as needed
document.getElementById("inner_window_1").children[1].innerHTML = `<b style=\"color:#BB311C;\">Prologue</b><br><br><img src="https://i.imgur.com/pCcMLOb.png" alt="Image" style="width: %;"><p>This is a story.<br><br>This is a story about the leading characters of Midcentury American life. It is not events as they happened. It is about an America that lived through the Summer of '68, the violence of Vietnam, and the mismanagement of Johnson. It is one where people could tell themselves that the embers of liberal optimism still burned, that America's children need not perish at home and abroad. It is a story about Robert Kennedy.<br><br>He believed he understood what America—the real America—cried out for. He understood that the people had been abandoned by a White House more invested in intra-party machinations than the burdens of war. Kennedy dreamed of a better tomorrow. He sided with love over hate, with peace over war. He would fight not for the few but We the People. And with his victory over the doubters, he would demonstrate the American Dream could still triumph.<br><br>This is the truth as he believed it to be. It is the story he told with absolute devotion. We are nothing without stories and, so, we invite you to believe as he did. If only for a moment, we ask that you believe in things that never were.</p>`;
document.getElementById("game_start").innerHTML = "<strong>The curtain rises.</strong>";

campaignTrail_temp.modBoxTheme = {
  "header_color": "#2D4443",
  "header_image_url": "https://i.imgur.com/qkNzdKZ.png",
  "header_text_color": "#ffffff",
  "description_text_color": "#000000",
  "description_background_color": "#ffffff",
  "main_color": "#2D4443",
  "secondary_color": "#1F1D19",
  "ui_text_color": "#FFFFFF"
}

campaignTrail_temp.temp_election_list = [
    {
        "id": 4,
        "year": 1968,
        "is_premium": 0,
        "display_year": "1969-1972"
    }
]

campaignTrail_temp.credits = "<button onclick='credits()'>The 𝐖. Team</button>"

let savedX = null;
let savedY = null;

credits = function() {
  let questions = document.querySelector(".inner_window_question");

    // Check if the menu already exists
    let popOutMenu = document.getElementById('popOutMenu');
    if (!popOutMenu) {
        // Create the pop-out menu container
        popOutMenu = document.createElement('div');
        popOutMenu.id = 'popOutMenu';
        popOutMenu.style.position = 'absolute'; // Change to absolute for relative positioning
        popOutMenu.style.width = '430px';
        popOutMenu.style.padding = '15px';
        popOutMenu.style.backgroundColor = '#fff';
        popOutMenu.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.1)';
        popOutMenu.style.border = '1px solid #ccc';
        popOutMenu.style.zIndex = '1000';
        popOutMenu.style.backgroundImage = 'url("https://i.imgur.com/sjCE31d.png")';
        popOutMenu.style.backgroundSize = 'cover';
        popOutMenu.style.backgroundPosition = 'bottom';
        popOutMenu.style.alignItems = 'center';     

        // Create the menu title
        const menuTitle = document.createElement('h1');
        menuTitle.innerText = 'File';
        menuTitle.style.textAlign = 'center';
            menuTitle.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            menuTitle.style.color = '#B62C1A';
            menuTitle.style.textShadow = '2px 2px 3px #000000';
        menuTitle.style.top = '-04px';   
        menuTitle.style.position = 'relative';
        menuTitle.style.marginTop = '-04px'; 
        menuTitle.style.marginBottom = '-04px'; 
        menuTitle.style.lineHeight = '0.7';
        // menuTitle.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        menuTitle.style.padding = '2px';            
        menuTitle.style.borderRadius = '1px';    
        menuTitle.style.display = 'block';     
        menuTitle.style.fontSize = '24px';
        // menuTitle.style.outline = '1px solid #0F0E0C';
        popOutMenu.appendChild(menuTitle);

        const pests = document.createElement('h2');
        pests.innerText = 'Codefront';
            pests.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            pests.style.color = '#B62C1A';
            pests.style.textShadow = '2px 2px 3px #000000';
            pests.style.fontSize = '24px';
        pests.style.textAlign = 'right';
        pests.style.position = 'relative';
        pests.style.marginTop = '-4px'; 
        pests.style.lineHeight = '0.7';
        // pests.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        pests.style.padding = '2px';            
        pests.style.borderRadius = '1px';       
        pests.style.display = 'block';    
        // pests.style.outline = '1px solid #0F0E0C';
        popOutMenu.appendChild(pests);
        
        const pestssubtxt = document.createElement('h3');
        pestssubtxt.innerText = 'Those who handled the coding for this project.';
            pestssubtxt.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            pestssubtxt.style.color = '#B62C1A';
            pestssubtxt.style.textShadow = '2px 2px 3px #000000';
            pestssubtxt.style.fontSize = '13px';
        pestssubtxt.style.marginBottom = '-04px'; 
        pestssubtxt.style.textAlign = 'right';
        pestssubtxt.style.top = '-04px';   
        pestssubtxt.style.position = 'relative';
        pestssubtxt.style.marginTop = '-04px'; 
        pestssubtxt.style.lineHeight = '0.7';
        // pestssubtxt.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        // pestssubtxt.style.padding = '2px';            
        // pestssubtxt.style.borderRadius = '1px';    
        pestssubtxt.style.display = 'block';    
        // pestssubtxt.style.outline = '1px solid #0F0E0C';
        pestssubtxt.style.marginTop = '-8px';
        popOutMenu.appendChild(pestssubtxt);

        // Create the menu list
        const menuListA = document.createElement('ul');
        menuListA.style.listStyle = 'none';
        menuListA.style.padding = '0';
        menuListA.style.maxHeight = '140px'; 
        menuListA.style.overflowY = 'auto'; 

        // Add menu items from the array
        creditListA.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.style.background = 'linear-gradient(rgba(81, 87, 84, 0.9), rgba(81, 87, 84, 0.5)), url("https://i.imgur.com/6xxWTMg.png")';
            menuItem.style.display = 'flex';
            menuItem.style.alignItems = 'flex-start';
            menuItem.style.marginBottom = '10px';
            menuItem.style.padding = '3px';            
            menuItem.style.borderRadius = '3px';     
            menuItem.style.outline = '1px solid #0F0E0C';

            const photo = document.createElement('img');
            photo.src = item.photo;
            photo.style.border = "1px solid #C9C9C9"; 
            photo.style.padding = "1px"; 
            photo.style.width = '100px';
            photo.style.height = '100px';
            photo.style.marginRight = '10px';

            const textAndButton = document.createElement('div');

            const text = document.createElement('p');
            text.style.fontSize = "13px"; 
            text.innerHTML = item.text; 
            text.style.margin = '0';

            textAndButton.appendChild(text);
            menuItem.appendChild(photo);
            menuItem.appendChild(textAndButton);

            menuListA.appendChild(menuItem);
        });
        popOutMenu.appendChild(menuListA);

        const enemies = document.createElement('h2');
        enemies.innerText = 'Writingfront';
            enemies.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            enemies.style.color = '#B62C1A';
            enemies.style.textShadow = '2px 2px 3px #000000';
        enemies.style.fontSize = '24px';
        enemies.style.textAlign = 'left';
        enemies.style.top = '0px';   
        enemies.style.position = 'relative';
        enemies.style.marginTop = '6px'; 
        enemies.style.lineHeight = '0.7';
        // enemies.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        enemies.style.padding = '2px';            
        enemies.style.borderRadius = '1px';    
        enemies.style.display = 'block';    
        // enemies.style.outline = '1px solid #0F0E0C';
        popOutMenu.appendChild(enemies);
        const enemiessubtxt = document.createElement('h3');
        enemiessubtxt.innerText = 'Those who wrote for this project.';
            enemiessubtxt.style.fontFamily = '"Bahnschrift SemiBold", "Bahnschrift", sans-serif';
            enemiessubtxt.style.color = '#B62C1A';
            enemiessubtxt.style.textShadow = '2px 2px 3px #000000';
            enemiessubtxt.style.fontSize = '13px';
        enemiessubtxt.style.textAlign = 'left';
        enemiessubtxt.style.top = '-04px';   
        enemiessubtxt.style.position = 'relative';
        enemiessubtxt.style.marginTop = '-04px'; 
        enemiessubtxt.style.lineHeight = '0.7';
        // enemiessubtxt.style.backgroundColor = 'rgba(219, 208, 208, 0.5)'; 
        enemiessubtxt.style.padding = '2px';            
        enemiessubtxt.style.borderRadius = '1px';    
        enemiessubtxt.style.display = 'block';    
        // enemiessubtxt.style.outline = '1px solid #0F0E0C';
        enemiessubtxt.style.marginTop = '-8px';
        enemiessubtxt.style.marginBottom = '-04px'; 
        popOutMenu.appendChild(enemiessubtxt);
        
        // Create the menu list
        const menuListB = document.createElement('ul');
        menuListB.style.listStyle = 'none';
        menuListB.style.padding = '0';
        menuListB.style.maxHeight = '310px'; 
        menuListB.style.overflowY = 'auto'; 

        // Add menu items from the array
        creditListB.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.style.background = 'linear-gradient(rgba(81, 87, 84, 0.9), rgba(81, 87, 84, 0.5)), url("https://i.imgur.com/jjKgAwb.png")';
            menuItem.style.display = 'flex';
            menuItem.style.alignItems = 'flex-start';
            menuItem.style.marginBottom = '10px';
            menuItem.style.backgroundColor = 'rgba(128, 142, 142, 0.5)'; 
            menuItem.style.padding = '3px';            
            menuItem.style.borderRadius = '3px';     
            menuItem.style.outline = '1px solid #0F0E0C';

            const photo = document.createElement('img');
            photo.src = item.photo;
            photo.style.border = "1px solid #C9C9C9"; 
            photo.style.padding = "1px"; 
            photo.style.width = '100px';
            photo.style.height = '100px';
            photo.style.marginRight = '10px';

            const textAndButton = document.createElement('div');

            const text = document.createElement('p');
            text.style.fontSize = "13px"; 
            text.innerHTML = item.text; 
            text.style.margin = '0';

            textAndButton.appendChild(text);
            menuItem.appendChild(photo);
            menuItem.appendChild(textAndButton);

            menuListB.appendChild(menuItem);
        });
        popOutMenu.appendChild(menuListB);        

        const closeButton = document.createElement('button');
        closeButton.innerText = 'Close';
        closeButton.onclick = closeCredits;
        popOutMenu.appendChild(closeButton);

        document.body.appendChild(popOutMenu);

        makeDraggable(popOutMenu);
    } 

    if (savedX !== null && savedY !== null) {
        popOutMenu.style.left = savedX + 'px';
        popOutMenu.style.top = savedY + 'px';
    }
    else {
        const buttonRect = event.target.getBoundingClientRect();
        popOutMenu.style.left = buttonRect.right + 382 + 'px'; // Offset X
        popOutMenu.style.top = buttonRect.top - 406 + 'px'; // Offset Y
        savedX = popOutMenu.getBoundingClientRect().left;
        savedY = popOutMenu.getBoundingClientRect().top;
    }

    // Display the menu
    popOutMenu.style.display = 'block';
  // credits = ["Coding: Mangolith", "Writing: Mangolith, QuoProQuid, Ettingermentum, CTA, Neo, Atom_Heart_Mother, StockdaleForTCT, River"]
  // text = "CREDITS:\n\n"
  // for (i in credits) {
  //     text += credits[i] + "\n"
  // }
  // alert(text)
}
function closeCredits() {
  const popOutMenu = document.getElementById('popOutMenu');
  if (popOutMenu) {
      savedX = popOutMenu.getBoundingClientRect().left;
      savedY = popOutMenu.getBoundingClientRect().top;

      popOutMenu.remove();
  }
}
function makeDraggable(element) {
    let isDragging = false;
    let offsetX, offsetY;

    element.onmousedown = function(event) {
        isDragging = true;
        offsetX = event.clientX - element.getBoundingClientRect().left;
        offsetY = event.clientY - element.getBoundingClientRect().top;

        document.onmousemove = function(event) {
            if (isDragging) {
                const newX = event.clientX - offsetX;
                const newY = event.clientY - offsetY;

                // Update the position of the element
                element.style.left = newX + 'px';
                element.style.top = newY + 'px';

                // Save the position in global variables
                savedX = newX;
                savedY = newY;
            }
        };

        document.onmouseup = function() {
            isDragging = false;
            document.onmousemove = null;
            document.onmouseup = null;
        };
    };
}

const creditListA = [ 
    { photo: 'https://i.imgur.com/8slrhyZ.png', text: '<b>Mangolith</b><br><b>CLASS: <span style="color: #8f1204;">F</b></span><br>', button: 'Defer', id: 'MANGO_A'},
]
const creditListB = [ 
    { photo: 'https://i.imgur.com/4jUjdBF.png', text: '<b>QuoProQuid</b><br><b>CLASS: <span style="color: #D9321E;">A</b></span><br>', button: 'Defer', id: 'QUO_A'},
    { photo: 'https://i.imgur.com/9BG8sNI.png', text: '<b>Neo</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'NEO_A'},
    { photo: 'https://i.imgur.com/xFc9GM4.png', text: '<b>CTA</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'CTA_A'},
    { photo: 'https://i.imgur.com/W171JPz.png', text: '<b>Ettingermentum</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'ETTINGERMENTUM_A'},
    { photo: 'https://i.imgur.com/DDNKTeK.png', text: '<b>Atom_Heart_Mother</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'ATOMHEART_A'},
    { photo: 'https://i.imgur.com/q65bK0A.png', text: '<b>StockdaleForTCT</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'STOCKDALE_A'},
    { photo: 'https://i.imgur.com/dVVbMnO.png', text: '<b>River</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'RIVER_A'},
    { photo: 'https://i.imgur.com/SE6OXzj.png', text: '<b>Bonbishka</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'BONBISHKA_A'},
    { photo: 'https://i.imgur.com/CGUIcAG.png', text: '<b>RouteVenus</b><br><b>CLASS: <span style="color: #D3C683;">B</b></span><br>', button: 'Defer', id: 'ROUTEVENUS_A'},
]

RecReading=true
e.altcolors=false
e.kennedyPic = "https://i.imgur.com/7Tljgem.png"
e.difficultychosen= 0

campaignTrail_temp.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 80,
        "fields": {
            "first_name": "Robert",
            "last_name": "Kennedy",
            "election": 4,
            "party": "Democratic",
            "state": "New York",
            "priority": 1,
            "description": "Bobby Kennedy is the President of the United States and a mass of contradictions. He is an agent of the shadows and a magnetic and hypnotizing performer. He oversaw integration of the South and is a figure of white rage. He is an anti-establishment icon and princeling. A hawkish dove. A radical liberal. A popular loner. He has no great legislative legacy, has founded no great institutions, and yet embodies in himself the possibility of redemptive change.<br><br>The performer playing this role should be able to capture Kennedy’s intensity, his adolescent, self-aggrandizing conviction that he alone must end an inherited war, heal a fractured party, undo his predecessor’s welfare system, and shepherd a nation still trying to decide if it should grow past the traumas of the previous decade or regress to an earlier age. While disguised by a constant, simmering rage, Bobby’s most essential characteristic is a deep loneliness, spurred by a fear that allowing others in will only bring him more hurt.<br><br>Ideal performer for this role is a male in their mid 40s in the tenor range.<br><br>",
            "color_hex": "#911834",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://i.imgur.com/DByf48V.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 1002,
        "fields": {
            "first_name": "Russell",
            "last_name": "Long",
            "election": 4,
            "party": "Democratic",
            "state": "Louisiana",
            "priority": 1,
            "description": "<p></p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/B8ziXug.png",
            "ingame_image_url": "https://i.imgur.com/T57rMr5.png",
            "role": "Vice President",
            "fullname": "Russell Long",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#BB321E; font-size: 23px;\">Russell Long</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #BB321E,  1px -1px 0 #BB321E,  -1px  1px 0 #BB321E,  1px  1px 0 #BB321E;\"> • Democratic • Louisiana</b></center><p>⠀⠀⠀⠀Russell Long distinguished himself as a failure the moment he entered the national stage. While liberals were willing to ignore his presence on the ticket as a necessary sacrifice for winning, the segregationist scion proved incapable of holding up his end of the bargain. While Kennedy won the election, he did so without carrying any of the former Confederate states Long was supposed to win over. For this alone, Long was written off as dead weight before he had even assumed his position.<br><br>⠀⠀⠀⠀These estimations proved correct. Over the past four years, the son of a fascist has moldered away in the Naval Observatory, playing no meaningful role in any of the administration’s initiatives. Kept on the stage solely by inertia and spite, he is now little more than a piece of the background than a true character.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 81,
        "fields": {
            "first_name": "Rogers",
            "last_name": "Morton",
            "election": 4,
            "party": "Republican",
            "state": "Maryland",
            "priority": 1,
            "description": "Rogers Morton is the Chairman of the Republican National Committee. While he is physically imposing—standing six foot and eight inches tall—he is always trying to make himself smaller, more marginal. He does not want to be the central player in this drama of American politics. He yearns for a place outside the spotlight, in a supporting role, the chorus, or—better yet—as a mere spectator.<br><br>The performer playing this role should capture Morton’s geniality, his excessive deference for others. Highly expressive and almost childlike in his earnestness, Morton wants to fulfill his obligations to the flagging party that Nixon put him in charge of. This desire, in turn, allows him to rationalize various unsavory and dubious actions. Beneath his Boy Scout demeanor, Rogers’s most essential characteristics are his desire to be well-liked and a deep fear that people only tolerate him because he is useful.<br><br>Ideal performer for this role is a male in their late 50s in the bass-baritone range.<br><br>",
            "color_hex": "#3f6989",
            "secondary_color_hex": null,
            "is_active": 1,
            "image_url": "https://i.imgur.com/prhGixm.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },

    // Republican VPs
    
    {
        "model": "campaign_trail.candidate",
        "pk": 50001,
        "fields": {
            "first_name": "Chuck",
            "last_name": "Percy",
            "election": 4,
            "party": "Republican",
            "state": "Illinois",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/Xs4bGCd.png",
            "ingame_image_url": "https://i.imgur.com/9D4xPxL.png",
            "role": "Senator",
            "fullname": "Chuck Percy",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Chuck Percy</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Illinois</b></center><p>⠀⠀⠀⠀Senator Charles Percy finds himself at a crossroads. Wait four years for another chance at the presidency, or latch himself onto a potentially unsuccessful ticket? A major figure within the Republican Party despite a relatively short time in office, it seems like all but fate for Percy to be the GOP nominee someday, and many thought 1972 to be the year. Despite his best effort, the Illinois moderate has found himself relinquished to the backbench, waiting his turn once again.<br><br>⠀⠀⠀⠀A strong moderate with close ties to the Rockefeller wing of the party, Chuck Percy offers foreign policy credentials, a chance to unite the Republican Party, and an extremely charismatic spokesman to fight back against Kennedy. Just make sure not to let him usurp your role on the ticket.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50002,
      "fields": {
          "first_name": "John",
          "last_name": "Lindsay",
          "election": 4,
          "party": "Republican",
          "state": "New York",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/ay1xuSB.png",
          "ingame_image_url": "https://i.imgur.com/kgwlK8K.png",
          "role": "Mayor",
          "fullname": "John Lindsay",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">John Lindsay</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • New York</b></center><p>⠀⠀⠀⠀He draws ire from the rest of his party. Even his ideological similars, like Governor Rockefeller, roll their eyes at his name. The Mayor of New York is a black sheep within a Republican Party that thirsts for conservatism. He keeps careful watch over a city that seems to be breaking at the seams—and is forced to take the blunt force trauma of any NYC mayor's political prospects.<br><br>⠀⠀⠀⠀Given the range of emotions expressed about Mayor John Vilet Lindsay seems to range from uncaring to loathing, why him? Well, in early attempts to show him off as a potential candidate for the Republican nomination, he was advertised as a charismatic force who could pull the rug right from underneath Kennedy—stealing his base with ease. It's said that if he's picked for the Vice Presidential nomination, millions of New Yorkers will cheer that he’s finally leaving the city.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50003,
      "fields": {
          "first_name": "George",
          "last_name": "Bush",
          "election": 4,
          "party": "Republican",
          "state": "Texas",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/jM7lpkp.png",
          "ingame_image_url": "https://i.imgur.com/4mH2SlA.png",
          "role": "Senator",
          "fullname": "George Bush",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">George Bush</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Texas</b></center><p>⠀⠀⠀⠀Newly minted Senator George Bush of Texas is a bit of a jack of all trades in his career. A former war hero who hails not from the hills of Texas. But from the elite halls of Maine, Massachusetts, and Connecticut. His family name made him a hot commodity in the Houston political swamp, and he soon found himself being pushed toward a political career.<br><br>⠀⠀⠀⠀After a failed campaign for the Senate and a brief stint in the House of Representatives, he was urged by the RNC to attempt a rematch against Senator Yarborough—although in the end, he faced a mudslinging contest against Representative Lloyd Bentsen which saw Bush's conservative credentials ripped to shreds. He won that election—and has made himself a comfy seat as a middle-of-the-road conservative, loyal to the party but willing to speak out against immoral happenings.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50004,
      "fields": {
          "first_name": "Caspar",
          "last_name": "Weinberger",
          "election": 4,
          "party": "Republican",
          "state": "California",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/ytfMkpE.png",
          "ingame_image_url": "https://i.imgur.com/y06pM1C.png",
          "role": "Representative",
          "fullname": "Caspar Weinberger",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Caspar Weinberger</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • California</b></center><p>⠀⠀⠀⠀A hawk of all trades—from welfare to the Cold War—newly elected Congressman Caspar W. Weinberger has quickly made his name as a fierce fighter against the excesses of the Kennedy economy. The vigilant Californian has made his way around state politics for much of the '50s and '60s. From State Assemblyman and chairman of the California GOP to the Department of Finance, he has finally found his home as a member of the House of Representatives.<br><br>⠀⠀⠀⠀Described by his fellow Congressmen as an annoying force against administration policy, he has specifically found himself an enemy of the White House's welfare policy, which allowed the name Weinberger to become well known within the Republican Party. Some have expressed concerns about his inexperience, others have called him a one-trick pony, but there's no doubt he's willing to take the job.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50005,
      "fields": {
          "first_name": "Jim",
          "last_name": "Rhodes",
          "election": 4,
          "party": "Republican",
          "state": "Ohio",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/eEH2LHT.png",
          "ingame_image_url": "https://i.imgur.com/mH0gaG7.png",
          "role": "Senator",
          "fullname": "Jim Rhodes",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Jim Rhodes</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Ohio</b></center><p>Jim Rhodes sits upon a throne within Ohio politics. The former governor—now a senator—finds himself at the seat of national intrigue as a potential running mate at the Republican National Convention. Despite his greatest attempts during his storied career to play coy on the offers and the issues—Rhodes cannot hide his ambition.<br><br>⠀⠀⠀⠀A popular moderate, two terms as the most beloved Governor of Ohio in God knows how many years wasn't enough to quench his thirst for power, and in 1970, he powered through Bob Taft and the Democrats to stake his claim within the United States Senate. Now, at the peak of his influence and power, he has finally cleared his voice and made his willingness to serve as Vice President of the United States known.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50006,
      "fields": {
          "first_name": "John",
          "last_name": "Tower",
          "election": 4,
          "party": "Republican",
          "state": "Texas",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/TnPPBuW.png",
          "ingame_image_url": "https://i.imgur.com/eGhF7Wq.png",
          "role": "Senator",
          "fullname": "John Tower",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">John Tower</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Texas</b></center><p>⠀⠀⠀⠀For a man of such short stature, Senator John Tower looms large within the current Republican Party. John Tower broke ground for the GOP within the South when he managed to flip Lyndon Johnson's old seat for the Republicans—since then, he has established himself as a new icon of conservatism within the party. Barry Goldwater, Strom Thurmond, and John Tower—these three find themselves the faces of a movement prime to take the White House come November '72. <br><br>⠀⠀⠀⠀A professional by all means, Tower wouldn't attempt to pull anything uncouth or make himself the star of the election—he merely sees himself as a man doing his job. His mission is to help defeat Bobby Kennedy and the Democrats, and he will see to it that it's done.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 50007,
      "fields": {
          "first_name": "Mark",
          "last_name": "Hatfield",
          "election": 4,
          "party": "Republican",
          "state": "Oregon",
          "priority": 1,
          "description": "<p>Put description here</p>",
          "color_hex": "#0000FF",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/2oW1R7L.png",
          "ingame_image_url": "https://i.imgur.com/shzvtMf.png",
          "role": "Senator",
          "fullname": "Mark Hatfield",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Mark Hatfield</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Oregon</b></center><p>⠀⠀⠀⠀Saint Mark of Oregon can balance this ticket. That's what they say. That's what party leaders continue to mutter as they once again send another memo to the Nixon office about how Senator Hatfield offers the best 'electoral quality' compared to other prospective candidates. The true thoughts behind their prayers are obfuscated behind a wall of concern for the Republican Party as America barrels towards a Nixon-Kennedy rematch.<br><br>⠀⠀⠀⠀Senator Hatfield, a man honest to his true feelings and unafraid to say what he means—seems neutral about the entire affair. The liberal Oregon Senator, like most Republicans, seems hesitant to tie himself to the current iteration of Richard Nixon—especially given some of the stances he has stood for before. However, we believe he would accept if Nixon stopped brooding and asked him personally.</p>",
          "candidate_score": 1,
          "running_mate": true
      }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 50008,
        "fields": {
            "first_name": "George",
            "last_name": "Wallace",
            "election": 4,
            "party": "Democatic",
            "state": "Alabama",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/8uNA0Nh.png",
            "ingame_image_url": "https://i.imgur.com/y16hInv.png",
            "role": "Governor",
            "fullname": "George Wallace",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">George Wallace</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Independent • Alabama</b></center><p>⠀⠀⠀⠀When confronted with the idea of George Wallace switching parties and joining the Republican field against President Kennedy, Republican leadership scoffed, gave a brief remark about how the party is welcoming to all who seek shelter from the current occupants, and waved the question off. After all, the actual idea seemed nearly impossible. Mayor Sam seems to have changed that.<br><br>⠀⠀⠀⠀George Corley Wallace—his name evokes emotion—whether it be love or wrath. His best attempts to drag down the Democratic ticket in '68 may have failed, but the former, current, and future Governor of Alabama birthed a movement that could very well decide the upcoming election. However, controversy follows the segregationist wherever he roams—and don't we already have enough of that?</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
        "model": "campaign_trail.candidate",
        "pk": 50009,
        "fields": {
            "first_name": "Bob",
            "last_name": "Dole",
            "election": 4,
            "party": "Republican",
            "state": "Kansas",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/wvZjOX8.png",
            "ingame_image_url": "https://i.imgur.com/rpZUfUU.png",
            "role": "Senator",
            "fullname": "Bob Dole",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Robert Dole</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Kansas</b></center><p>⠀⠀⠀⠀Rising quickly through the GOP backbenches, Senator Bob Dole offers a look into the next generation of the Republican Party. The young war hero's characteristics reflect many of the values of the upcoming era. A solid conservative with a panache for fiery speeches on the Senate floor, there's no doubt he'd be willing to do the dirty work when it comes time to start mudslinging.<br><br>⠀⠀⠀⠀For you, Dole offers a contrast. A chance to move the makeup of the Republican ticket straight into the middle. With the conservative wing ever hesitant to embrace a man modeling himself after the Kennedys, you'll need someone who can whip them back in line. Just be careful. His bravado might lead to unnecessary mistakes in the heat of the campaign.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
        "model": "campaign_trail.candidate",
        "pk": 50010,
        "fields": {
            "first_name": "Bob",
            "last_name": "Dole",
            "election": 4,
            "party": "Republican",
            "state": "Kansas",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/wvZjOX8.png",
            "ingame_image_url": "https://i.imgur.com/rpZUfUU.png",
            "role": "Senator",
            "fullname": "Bob Dole",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Robert Dole</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Kansas</b></center><p>⠀⠀⠀⠀Rising quickly through the GOP backbenches, Senator Bob Dole offers a look into the next generation of the Republican Party. The young war hero's characteristics reflect many of the values of the upcoming era. A solid conservative with a panache for fiery speeches on the Senate floor, there's no doubt he'd be willing to do the dirty work when it comes time to start mudslinging.<br><br>⠀⠀⠀⠀For you, Dole offers a chance. A mouthpiece who will gladly go on the offensive against the Democrats. There's no doubt you could manipulate him into becoming an attack dog, allowing you to focus on far more important things. Just be careful. His mouth might be too big for his brain.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
         "model": "campaign_trail.candidate",
          "pk": 50011,
          "fields": {
              "first_name": "Robert",
              "last_name": "Byrd",
              "election": 4,
              "party": "Democratic",
              "state": "West Virginia",
              "priority": 1,
              "description": "<p>Put description here</p>",
              "color_hex": "#0000FF",
              "secondary_color_hex": null,
              "is_active": 0,
              "image_url": "https://i.imgur.com/neNqrJ8.png",
              "ingame_image_url": "https://i.imgur.com/qwUYoUd.png",
              "role": "Majority Whip",
              "fullname": "Robert Byrd",
              "electoral_victory_message": "This guy wins!",
              "electoral_loss_message": "This guy loses!",
              "no_electoral_majority_message": "We all win?",
              "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#BB321E; font-size: 23px;\">Robert Byrd</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #BB321E,  1px -1px 0 #BB321E,  -1px  1px 0 #BB321E,  1px  1px 0 #BB321E;\"> • Democratic • West Virginia</b></center><p>⠀⠀⠀⠀Ever since he escaped from his cell of Appalachian poverty to haunt the basements of the Hill, liberals have looked at the face of Robert Byrd and seen the devil. When he outwitted the Senate’s liberals to take the title of Majority Whip, it was yet another example of how far the nation and the party had fallen. But worry they did not. Men like Byrd were exactly why they had elected you—to fight against the reactionary right and its agents in the halls of power.<br><br>⠀⠀⠀⠀You saw things differently. You saw yourself in the man, how he came from nothing. You saw him not as an obstacle, but a vehicle. It’s hard to say you were right. For years, Byrd has been the face of a rightward shift in your administration that has left liberals by the wayside. While this might make him a logical choice for your next partner in your eyes, it also means you could risk an outright mutiny if you can’t manage a smooth landing at the convention.</p>",
              "candidate_score": 1,
              "running_mate": true
          }
      },
      {
        "model": "campaign_trail.candidate",
        "pk": 50012,
        "fields": {
            "first_name": "Strom",
            "last_name": "Thurmond",
            "election": 4,
            "party": "Republican",
            "state": "South Carolina",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/uamNBch.png",
            "ingame_image_url": "https://i.imgur.com/GH9IyJ1.png",
            "role": "Senator",
            "fullname": "Strom Thurmond",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Strom Thurmond</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • South Carolina</b></center><p>⠀⠀⠀⠀You’ve been snared in a trap—some kind of plot to kill any chance of victory over Kennedy—because you know goddamn well that the South Carolina delegation, even with the rest of their ’like-minded’ allies in the area, didn't have the delegates to hoist Thurmond of all people onto the ticket. There’s got to be something bigger going on. Regardless, there’s nothing you can do now, as throwing the staunch segregationist off the ticket would be political suicide in the key southern states you need to win over.<br><br>⠀⠀⠀⠀If there is some long-con to his placement as your running mate, Thurmond is none the wiser, smiling and waving to the crowds gathered in Charleston. It’s almost as if he genuinely believes he’s going to be vice president. It enrages you that he’s either too dumb to see the realities of your position against Bobby, or that he simply doesn’t care about you at all.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
        "model": "campaign_trail.candidate",
        "pk": 50013,
        "fields": {
            "first_name": "Richard",
            "last_name": "Nixon",
            "election": 4,
            "party": "Republican",
            "state": "South Carolina",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://i.imgur.com/PXiYolb.png",
            "ingame_image_url": "https://i.imgur.com/pfNVC3r.png",
            "role": "Former Vice President",
            "fullname": "Richard Nixon",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<p>You're fucked</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
      {
          "model": "campaign_trail.candidate", // Good Long Desc
          "pk": 50014,
          "fields": {
              "first_name": "Russell",
              "last_name": "Long",
              "election": 4,
              "party": "Democratic",
              "state": "Louisiana",
              "priority": 1,
              "description": "<p></p>",
              "color_hex": "#0000FF",
              "secondary_color_hex": null,
              "is_active": 0,
              "image_url": "https://i.imgur.com/B8ziXug.png",
              "ingame_image_url": "https://i.imgur.com/T57rMr5.png",
              "role": "Vice President",
              "fullname": "Russell Long",
              "electoral_victory_message": "This guy wins!",
              "electoral_loss_message": "This guy loses!",
              "no_electoral_majority_message": "We all win?",
              "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#BB321E; font-size: 23px;\">Russell Long</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #BB321E,  1px -1px 0 #BB321E,  -1px  1px 0 #BB321E,  1px  1px 0 #BB321E;\"> • Democratic • Louisiana</b></center><p>⠀⠀⠀⠀Russell Long distinguished himself as a failure the moment he entered the national stage. While liberals were willing to ignore his presence on the ticket as a necessary sacrifice for winning, the segregationist scion proved incapable of holding up his end of the bargain. While Kennedy won the election, he did so without carrying any of the former Confederate states Long was supposed to win over. For this alone, Long was written off as dead weight before he had even assumed his position.<br><br>⠀⠀⠀⠀But quietly, this son of a fascist has begun to come into his own over the past few years. Whether it be by hook or by crook, Long has managed to stamp his name on the administration’s signature accomplishments. Although far from a star in any show, he can now claim something of a role. For him, that is more than enough.</p>",
              "candidate_score": 1,
              "running_mate": true
          }
      },
      {
          "model": "campaign_trail.candidate", // Good Byrd Desc
          "pk": 50015,
          "fields": {
              "first_name": "Robert",
              "last_name": "Byrd",
              "election": 4,
              "party": "Democratic",
              "state": "West Virginia",
              "priority": 1,
              "description": "<p>Put description here</p>",
              "color_hex": "#0000FF",
              "secondary_color_hex": null,
              "is_active": 0,
              "image_url": "https://i.imgur.com/neNqrJ8.png",
              "ingame_image_url": "https://i.imgur.com/qwUYoUd.png",
              "role": "Majority Whip",
              "fullname": "Robert Byrd",
              "electoral_victory_message": "This guy wins!",
              "electoral_loss_message": "This guy loses!",
              "no_electoral_majority_message": "We all win?",
              "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#BB321E; font-size: 23px;\">Robert Byrd</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #BB321E,  1px -1px 0 #BB321E,  -1px  1px 0 #BB321E,  1px  1px 0 #BB321E;\"> • Democratic • West Virginia</b></center><p>⠀⠀⠀⠀Ever since he escaped from his cell of Appalachian poverty to haunt the basements of the Hill, liberals have looked at the face of Robert Byrd and seen the devil. When he outwitted the Senate’s liberals to take the title of Majority Whip, it was yet another example of how far the nation and the party had fallen. But worry they did not. Men like Byrd were exactly why they had elected you—to fight against the reactionary right and its agents in the halls of power.<br><br>⠀⠀⠀⠀You saw things differently. You saw yourself in the man, how he came from nothing. You saw him not as an obstacle, but a vehicle. You’re convinced you were right. For years, Byrd has been your arm in the Senate, employing his manic work ethic to maneuver around the chamber’s dinosaurs. Now, with Long halfway back to his swamp, Byrd’s staff has informed yours of his willingness to be on your ticket. To you, nothing could make more sense.</p>",
              "candidate_score": 1,
              "running_mate": true
          }
      },
      {
        "model": "campaign_trail.candidate",
        "pk": 50016,
        "fields": {
            "first_name": "Bill",
            "last_name": "Scranton",
            "election": 4,
            "party": "Republican",
            "state": "Pennsylvania",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#0000FF",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/aclWr7l_82C_S8fQ/scranton.png",
            "ingame_image_url": "https://file.garden/aclWr7l_82C_S8fQ/scrantonplay1.png",
            "role": "Former Governor",
            "fullname": "Bill Scranton",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<center style=\"line-height: 0.7; margin-top: -12px;\"><b style=\"color:#2191C6; font-size: 23px;\">Bill Scranton</b> <b style=\"color:#1F1D19; font-size: 22px; text-shadow: -1px -1px 0 #2191C6,  1px -1px 0 #2191C6,  -1px  1px 0 #2191C6,  1px  1px 0 #2191C6;\"> • Republican • Pennsylvania</b></center><p>⠀⠀⠀⠀Bill Scranton is, to put it frankly, a has-been. The governor of Pennsylvania and former great liberal Republican hope of 1964 is out of a job, and a bit desperate for cash. This, of course, is very good news for you, Sam. As he is a sort of Kennedy-lite Republican, a man like him would go a long way in keeping the Rockefellers from staying home in November.<br><br>⠀⠀⠀⠀Unfortunately, there is one hiccup. Scranton holds tight to his principles, and as a result hates you even more than he hated Goldwater in 1964. If you tell him to spout any rhetoric he deems too conservative, he will flat out refuse, even though he's too loyal to his party to leave the ticket outright. If you pick him, he's best kept at arms length, where he doesn't have to think about you too much.</p>",
            "candidate_score": 1,
            "running_mate": true
        }
      },
    // Third Party Trash
    {
        "model": "campaign_trail.candidate",
        "pk": 82,
        "fields": {
            "first_name": "",
            "last_name": "Bumpkin",
            "election": 4,
            "party": "Outrage",
            "state": "",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#75715e",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 83,
        "fields": {
            "first_name": "",
            "last_name": "Fairies",
            "election": 4,
            "party": "Peace and Love",
            "state": "",
            "priority": 1,
            "description": "<p>Put description here</p>",
            "color_hex": "#c5dca0",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://www.jetsimon.com/public/candidateexample.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    }
]

campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 109261,
        "fields": {
            "candidate": 80,
            "running_mate": 1002
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 1,
        "fields": {
            "candidate": 81,
            "running_mate": 50001
        }
    }
]

campaignTrail_temp.opponents_default_json = [
    {
        "election": 4,
        "candidates": [
            80,
            81,
            82,
            83
        ]
    }
]

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 4,
        "candidates": [
            80,
            81,
            82,
            83
        ]
    }
]

jet_data = {
    "headerColor": "#2d4443",
    "windowColor": "#e2dedc",
    "containerColor": "#2d4443",
    "innerWindowColor": "#dfdfd9",
    "bannerImageUrl": "https://imgur.com/Vzxjx7V",
    "backgroundImageUrl": "https://imgur.com/CH5WNG0",
    "endingTextColor": "#000000",
    "gameTitle": "Things That Never Were"
}

//#startcode

const containers = document.querySelectorAll('.container');
containers.forEach(function(container) {
    container.style.border = '1px solid #C9C9C9';  
});
const gameWindow = document.getElementById('game_window');
if (gameWindow) {
  gameWindow.style.border = '1px solid #C9C9C9';  
}

$("#dynamic-favicon").attr("href","https://i.imgur.com/mR2eKr1.png");
corrr = `<div style="font-size: 8px; font-family: monospace; color: white;">
    </div>
    `;
nct_stuff.themes[nct_stuff.selectedTheme].coloring_title = "#2d4443";

nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "#2D4443";

document.getElementsByClassName("game_header")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_title;

$("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;
$("#game_window")[0].style.backgroundImage = "url(https://i.imgur.com/39bg8Op.png)" 

$(".container")[0].style.backgroundColor = "#1F1D19";

document.body.background = "https://i.imgur.com/lRtDE0o.png";

document.getElementById("header").src = "https://i.imgur.com/o3dxdIc.png";

document.body.background = "https://i.imgur.com/AW3OKHP.png";

document.head.innerHTML += "<style>#results_container {color:#000000;}</style>";

                
let changesInProgress = false;

// Define the MutationObserver
let masterObserver = new MutationObserver(masterFunction);


// Master function
function masterFunction() {
    if (changesInProgress) return;
    changesInProgress = true;
    masterObserver.disconnect();

    if(localStorage.getItem("hasAltColors")){
      addAltColorDropDown()
    }

    changesInProgress = false;
    masterObserver.observe(document.body, { childList: true, subtree: true });
}

masterObserver.observe(document.body, { childList: true, subtree: true });

function applyColorStyles() {
    let wordsToFind = ['Advisor Mode?','Change Election Night?', 'Select coalition difficulty:', 'Please select the election you will run in:', 'This scenario was made by', 'Please select your party:', 'Please select your candidate:', 'How would you like the seats to be allocated?', 'Select campaign difficulty:', 'Enable tooltips?'];

    walkAndReplace(document.body, wordsToFind);
}

const bodyElement = document.body;

async function appendStyle() {
    var metaTag=document.createElement('meta');
    metaTag.name = "viewport";
    metaTag.content = "width=device-width, initial-scale=1";
    document.getElementsByTagName('head')[0].appendChild(metaTag);

    if (!document.querySelector('#radio-option-style')) {
        let style = document.createElement('style');
        style.type = 'text/css';
        style.id = 'radio-option-style';
        style.innerHTML = `
        @font-face {
            font-family: 'Playbill';
            src: url('/fonts/Playbill.woff2') format('woff2'),
                url('/fonts/Playbill.ttf') format('truetype');
            font-weight: normal;
            font-style: normal;
        }
        .playbill-logo {
            background-color: #FFDC00; /* Yellow background */
            color: black;
            font-family: 'Playbill', serif;
            font-weight: bold;
            font-size: 24px;
            text-align: center;
            width: 541px;
            height: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .playbill-logo span {
            display: inline-block;
            transform: scaleX(1.3); /* Stretches the text horizontally */
            letter-spacing: 3px; /* Adjust letter spacing if needed */
        }

        @keyframes pulseGlow {
          0% {
            text-shadow: 0 0 5px #1F1D19, 0 0 10px #555045, 0 0 15px #BC331E;
          }
          50% {
            text-shadow: 0 0 10px #1F1D19, 0 0 20px #555045, 0 0 30px #BC331E;
          }
          100% {
            text-shadow: 0 0 5px #1F1D19, 0 0 10px #555045, 0 0 15px #BC331E;
          }
        }
        @keyframes txtcolor {
          0% {
            color: 0 0 5px #F8F8F8, 0 0 10px #555045, 0 0 15px #BC331E;
            text-shadow: 0 0 5px #1F1D19, 0 0 10px #555045, 0 0 15px #BC331E;
          }
          100% {
            color: 0 0 5px #040404, 0 0 10px #555045, 0 0 15px #F8F8F8;
            text-shadow: 0 0 5px #F8F8F8, 0 0 10px #F8F8F8, 0 0 15px #F8F8F8;
          }
        }
        #inner_window_1 {
          background-color: #1F1D19;
          height: 494px; 
          color: #F8F8F8;
        }
        #inner_window_1 p {
          animation: pulseGlow 2s infinite alternate;
        }

        @keyframes bgFadeS1 {
          0% {
            background-color: #1F1D19;
          }
          20% {
            background-color: #1F1D19;
          }
          100% {
            background-color: #3A3934;
          }
        }
        @keyframes bgFadeS2 {
          0% {
            background-color: #3A3934;
          }
          20% {
            background-color: #3A3934;
          }
          100% {
            background-color: #56524B;
          }
        }
        @keyframes bgFadeS3 {
          0% {
            background-color: #56524B;
          }
          20% {
            background-color: #56524B;
          }
          100% {
            background-color: #87857E;
          }
        }
        @keyframes bgFade2 {
          0% {
            background-color: #1F1D19;
          }
          20% {
            background-color: #1F1D19;
          }
          100% {
            background-color: #F8F8F8;
          }
        }
        @keyframes picFade {
         0% {
            opacity: 0; /* Fully transparent */
          }
          20% {
            opacity: 0;
          }
          100% {
            opacity: 1; /* Fully dark */
          }
        }

        #election_image {
          margin-left: 0px;
          margin-top: 0px;
          width:448px;
          height: 317px;
          background-image: 
            linear-gradient(to right, transparent, rgba(32, 30, 26, 1)), 
            url('https://i.imgur.com/nyGmGWf.gif'); 
          background-size: cover; 
          z-index: 1;
        }
        #election_image img{
          padding: 1px 1px; 
          border: 1px solid #C9C9C9;
          z-index: 0;
          opacity: 0;
        }
        

        #inner_window_2{
          background-color: #DFDFD9; 
          animation: bgFadeS1 1s ease-in-out forwards !important;
        }
        #election_description_window{
          background-color: #1F1D19;
          font-size:12.6px;
          height: 317px;          
        }
        #election_summary{
          text-align: right;
          width:auto;
          z-index: 0;
          color: #DFDFD9;
          position: absolute; 
          left:652px;
          top: 50px;
          text-shadow: 
            0px 0px 6px rgba(32, 29, 26, 0.3),
            0px 0px 8px rgba(32, 29, 26, 0.8),
            0px 0px 1px rgba(32, 29, 26, 1); 
        }
        #election_summary p {
          font-size: 14px;
          width: 645px;
          margin-left: -400px;
        }
        #election_id_button {
          position: absolute; 
          left:auto;
          top:auto;
          margin-left:-260px;
          margin-top:-4px;
        }
        #credits {
          position: relative;
          left:-253px;
          bottom: -90px;
        }
        #candidate_description_window {
          background-color: #1F1D19;
          overflow:hidden;
        }
        #running_mate_description_window {
          background-color: #1F1D19;
          overflow:hidden;
        }
  
        #opponent_selection_description_window {
            margin-left: 0px;
            margin-top: 0px;
            width: 912px;
            height: 317px;
            background-color: #1F1D19; /* Fallback background */
            // background-image: 
            //     linear-gradient(to right, transparent, rgba(32, 30, 26, 1)) , 
            //     url('https://i.imgur.com/1n3gWGS.png');
            background-repeat: no-repeat;
            background-size: 50% 100%, auto 100%; /* Ensures the gradient is only as wide as the image */
            background-position: left, left; /* Aligns both gradient and image to the left */
            z-index: 1;
            font-size: 12.6px;
        }

        #opponent_selection_description_window p:nth-of-type(1) {
          color: #DFDFD9;
          content: "";
        }
        #opponent_selection_description_window p:nth-of-type(2) {
          color: #DFDFD9;
          position: absolute; 
          top: 66px;
          left: 290px;
          width: 620px;
          text-align: left;
        }
        #opponent_selection_description_window p:nth-of-type(3) {
          color: #DFDFD9;
          content: "";
        }

        #inner_window_3 {
          animation: bgFadeS2 1s ease-in-out forwards !important;
        }
        #inner_window_4 {
          animation: bgFadeS3 1s ease-in-out forwards !important;
        }

        :root {
          --stroke-color: #BB321E;
          --fill-color: #1F1D19;
          --left-space: -434px; 
          --from-Scroll: 340%;
          --to-Scroll: -275.82%%;
        }

        #candidate_summary {
          margin-top: -15px;
          font-size: 15.6px;
          z-index: 0;
          color: #DFDFD9;
        }
        #running_mate_summary ul {
          padding-left: 0;
        }
        #running_mate_summary li:not(:first-child) {
            display: none;
        }
        #running_mate_summary li {
          margin-bottom: 4px; /* Adjust as needed */
        }
        #running_mate_summary {
          margin-top: -15px;
          font-size: 15px;
          z-index: 0;
          color: #DFDFD9;
        }

        #running_mate_summary li {
            display: block;
            text-indent: -9999px; /* Push "Name: " off-screen */
            overflow: hidden;
            white-space: nowrap;
        }

        #running_mate_summary li::after {
            content: " " attr(data-name); /* Keep only the actual name */
            text-indent: 0; /* Reset indent */
            display: inline-block;
        }

        @keyframes scrollLeft {
          from {
            transform: translateX(var(--from-Scroll));
          }
          to {
            transform: translateX(var(--to-Scroll));
          }
        }
        @keyframes scrollLeft {
          from {
            transform: translateX(320%);
          }
          to {
            transform: translateX(-295.82%);
          }
        }

        #candidate_summary p {
          font-family: "Bahnschrift SemiBold", "Bahnschrift", sans-serif;
          font-size: 26px;
          font-weight: bold;
          text-align: center;
          position: relative;
          color: #1F1D19; 
          display: inline-block;
          white-space: nowrap;
          margin-top: -2px;
          z-index: 1;
          animation: scrollLeft 32s linear infinite;
        }

        #candidate_summary p::before,
        #candidate_summary p::after {
          content: var(--text-content, "Default Text");
          position: absolute;
          top: 0;
          width: 100%;
          white-space: nowrap;
          color: var(--fill-color);
          z-index: -1; 
        }

        #candidate_summary p::before {
          transform: translateX(var(--left-space));
        }
        #candidate_summary p::after {
          transform: translateX(5px);
        }
        #candidate_summary p::before,
        #candidate_summary p::after {
          font-size: 24px;
          text-shadow: 
            1px 0 0 var(--stroke-color), 
            1px 1px 0 var(--stroke-color), 

            -1px 0 0 var(--stroke-color), 
            -1px 1px 0 var(--stroke-color), 

            -1px -1px 0 var(--stroke-color), 
            1px -1px 0 var(--stroke-color); 
        }

        #running_mate_image {
          width: 253px;
          height: 341px;
          margin-right: 20px;
          border:none;
          outline:none;
        }
        #running_mate_image img{
          width: 253px;
          height: 301px;
          padding: 1px 1px; 
          outline: 1px solid #C9C9C9;
          margin-top: 24px;
        }

        #candidate_image{
          width: 253px;
          height: 341px;
          margin-right: 20px;
          border:none;
          outline:none;
        }
        #candidate_image img{
          width: 253px;
          height: 301px;
          padding: 1px 1px; 
          outline: 1px solid #C9C9C9;
          margin-top: 24px;
        }
        #inner_window_4,
        #inner_window_3{
          background-color: #DFDFD9; 
          overflow: hidden;
        }

        .button_container {
            position: absolute;
            top: 265px;
            left: 13px; 
            display: flex; 
            gap: 20px;
            margin-top: 10px; 
        }

        .final_results_table {
            width: 432px !important;    
        }

        .final_results_table th, .final_results_table td {
            padding: 2px 1px; 
            border: 1px solid #ddd;
        }
        
        .map_footer {
            gap: 0px !important;  
        }

        #overall_election_details a, #recommended_reading_box a {color: #00f;}
        #recommended_reading_box { margin-left: auto; margin-right: auto; border-width: 2px; border-style: none none double; width: auto; background-image: url('https://i.imgur.com/7QVq556.png'); height: 27em; }

        #question_form   {
            font-family: Arial, "Helvetica Neue", Helvetica, sans-serif!important;
            font-size:1.12em!important;
            line-height: 1;
        }
        #question_form form[name="question"] input[type="radio"][name="game_answers"] {
            //accent-color: #4CAF50; 
            margin-left: -6px; /* Adjust this value to move the button left */
        }
        // #question_form .radio-group input[type="radio"] {
        //     margin-left: -30px; /* Adjust this value to move the button left */
        // }
        #question_form form[name="question"] label {
            display: inline-block;
            vertical-align: top;
            max-width: 97%; /* Limit the label width so it wraps at an appropriate length */
            margin-bottom: 7px; 
        }
        .inner_inner_window {
          display: flex;
          flex-direction: column;
        }
        .inner_inner_window h3{
            padding: 5px;
        }
        
        .campaign_trail_start_emphasis {
          background-color: #1F1D19;
        }

        #candidate_pic,
        #running_mate_pic,
        .inner_window_sign_display {
            height: 14em;
        }
        #candidate_pic {
            margin-left: 159px;
        }
        #running_mate_pic {
            margin-right: 159px;
        }
        .inner_window_sign_display {
            width: 27%;
        }
        #visit_window {
            height: auto;
        }
        #visit_content {
            height: 79%;
        }
        
        @keyframes show {
            0% {
                opacity: 0;
            }
            100% {
                opacity: 1;
            }
        }
        #election_night_content h3 {
            display: none;
        }
        #visit_content h3 {
            display: none;
        }
        #election_night_window img {
            opacity: 0.95;
            width: 260px; /* Adjust as needed */
            height: auto; /* Maintain aspect ratio */
            border: 1px solid transparent;
            outline: 1px solid #201F1A;
            box-shadow: none !important;
        }

        #visit_content img {
            opacity: 0.95;
            width: 260px; /* Adjust as needed */
            height: auto; /* Maintain aspect ratio */
            border: 1px solid transparent;
            outline: 1px solid #201F1A;
            box-shadow: none !important;
        }

        .overlay_window {
            border: none !important;
            top: 23px !important;
            box-shadow: rgba(0, 0, 0, 0.7) 0px 10px 15px;
            background: none !important;
            opacity: 0; 
            animation: show 150ms ease-in-out forwards;
        }

        .overlay_window:before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: #DFDFD9 !important;
            opacity: 0.95;
            border: 1px solid #201F1A;
            border-radius: 6px;
            z-index: -1;
        }

        #map_container {
          height: 30.78em
        }
        .description_window_small{
            height: 50%;
        }
        #map_footer{
            margin-top: auto !important;
        }

        #overall_details_container{
                height: 98%;
                overflow: auto;
        }

        #overall_result,
        #final_results_description,
        #election_summary{
            overflow: auto;
            overflow-x:hidden;
        }
        .overlay_window_content h3 {
            background-color: #DBD0D0;
        }
        .inner_inner_window h3 {
            background-color: #DBD0D0;
        }


    .text-box {
      position: relative;
      display: inline-block;
      color: white;
      padding: 10px;
    }

    .text-box::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: black;
      opacity: 0.5; /* Adjust transparency */
      z-index: -1; /* Puts it behind the text */
      border-radius: 5px;
    }

    .tooltip {
        position: absolute; 
        visibility: hidden; 
        opacity: 0;
        transition: opacity 0.3s ease, visibility 0s 0.3s; 
        pointer-events: none; 
    }

    .tooltip-container:hover .tooltip {
        pointer-events: auto; 
        transition-delay: 0s; 
        background-color: #201F1A;
        background-Image: url("https://i.imgur.com/sjCE31d.png");
        background-size: cover; 
        font-family: Arial, sans-serif !important;
        font-style: normal !important;
        box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
        text-align: left; 
        line-height: 1.2; 
    }

    .tooltip img {
        display: block; 
        margin: 0 auto -13px;
        // border: 1px solid #C9C9C9;
    }

    .mytooltipBLUE {
        position: relative;
        display: inline-block;
        cursor: pointer;
        text-decoration: none;
        font-style: italic; 
        color: #1F1E19;
        text-shadow: 0px 0px 2px rgba(44, 162, 215, 0.6); 
    }

    .mytooltipRED {
        position: relative;
        display: inline-block;
        cursor: pointer;
        text-decoration: none;
        font-style: italic; 
        color: #1F1E19;
        text-shadow: 0px 0px 2px rgba(187, 50, 30, 0.6);
    }

    .mytooltipBLUE .mytooltiptext {
        width: 240px;
        background: linear-gradient(rgba(81, 87, 84, 0.98), rgba(158, 168, 163, 0.95));
        color: black;
        text-align: center;
        border-radius: 6px;
        padding: 10px;
        position: absolute;
        z-index: 99;
        bottom: 60%;
        left: 30%;
        margin-left: -90px;
        opacity: 0;
        transition: opacity 0.3s;
        border: 1px solid black;
        pointer-events: none;
        font-size: 13px !important;
        line-height: 1.5em !important;
        font-weight: normal !important;
        font-style: normal !important;
        color: black !important;
        text-shadow: none !important;
    }

    .mytooltipRED .mytooltiptext {
        width: 240px;
        background: linear-gradient(rgba(81, 87, 84, 0.98), rgba(158, 168, 163, 0.95));
        color: black;
        text-align: center;
        border-radius: 6px;
        padding: 10px;
        position: absolute;
        z-index: 99;
        bottom: 60%;
        left: 30%;
        margin-left: -90px;
        opacity: 0;
        transition: opacity 0.3s;
        border: 1px solid black;
        pointer-events: none;
        font-size: 13px !important;
        line-height: 1.5em !important;
        font-weight: normal !important;
        font-style: normal !important;
        color: black !important;
        text-shadow: none !important;
    }

    .mytooltipBLUE .mytooltiptext img {
        max-width: 240px;
        height: auto;
        border: 1px solid black;
    }

    .mytooltipRED .mytooltiptext img {
        max-width: 240px;
        height: auto;
        border: 1px solid black;
    }

    .mytooltipBLUE:hover .mytooltiptext {
        opacity: 1;
        transition-delay: 0.5s;
    }

    .mytooltipRED:hover .mytooltiptext {
        opacity: 1;
        transition-delay: 0.5s;
    }

    .mytooltipBLUE:hover .bubble {
      opacity: 1;
      transition-delay: 0.5s;
    }

    .mytooltipRED:hover .bubble {
      opacity: 1;
      transition-delay: 0.5s;
    }
    .bubble {
      position: absolute;
      text-shadow: none;
      width: 250px;
      background: #fff;
      border-radius: 40px;
      padding: 24px;
      text-align: center;
      color: #000;
      opacity: 0;
      z-index: 99;
      bottom: 150%;  /* Shifted up further */
      left: -60px;  /* Shifted left more */
      margin-bottom: 10px;
      border: 1px solid black;
      pointer-events: none;
    }

    .bubble-bottom-left:before, .bubble-bottom-left:after {
    content: "";
    width: 0px;
    height: 0px;
    position: absolute;
    pointer-events: none;
    left: 62px;  /* Adjusted positioning */
    bottom: -28px;  /* Adjusted positioning */
    }

    .bubble-bottom-left:after {
    border-left: 35px solid black;
    border-right: 1px solid transparent;
    border-top: 1px solid transparent;
    border-bottom: 28px solid transparent;
    }

    .bubble-bottom-left:before {
    border-left: 24px solid #fff;
    border-right: 12px solid transparent;
    border-top: 12px solid #fff;
    border-bottom: 20px solid transparent;
    left: 63px;  /* Slight adjustment to position over the black triangle */
    bottom: -27px;  /* Slight adjustment to position over the black triangle */
    z-index: 100;  /* Make sure this is above the black triangle */
    }

    .mytooltip:hover .bubble-bottom-left:before,
    .mytooltip:hover .bubble-bottom-left:after {
    opacity: 1;
    }
    #election_image img {
    float: left;
    height:214px;
    width:300px;
    margin-right: 10px; /* To give some space between the image and the text */
    margin-bottom: -10px; /* To ensure there's space between the image and any content below */
    }

    #election_summary{
    overflow: visible;
    overflow-x:visible;
    margin-left: 5px;
    height: auto;
    }

    #inner_window_2,
    #inner_window_3,
    #inner_window_4{
    width:938px;
    height:562px;
    margin-left: auto;
    margin-right: auto;
    margin-top: auto;
    margin-top: auto;
    }
    #recommended_reading_box{
    height: 80%;
    overflow: auto;
    }
    .person_button{
    margin-top:0.2em
    }
        .tooltip-container {
          opacity: 1;
          transition-delay: 0.5s;
          border-bottom: 1px dotted blue; 
        }
        
        .tooltip {
            position: absolute;
            background-color: #333;
            color: #fff;
            padding: 8px;
            border-radius: 6px;
            opacity: 0;
            transition: opacity 0.3s;
            z-index: 1;
            max-width: 200px; 
            text-align: center; 
            left: 61%; 
            top: 4%; 
            transform: translate(-50px, 0px); 
        }
        
        .tooltip img {
            max-width: 50%; 
        }

        .rounded-box {
            display: flex;
            flex-direction: column;
            justify-content: center;
            border: 2px solid black;
            margin: 10px;
            background-color: white;
            border-radius: 4px;
            overflow: hidden;
        }

        #achievement-box {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background-color: #4CAF50;
          color: white;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 18px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          opacity: 0;
          transition: opacity 1s ease-in-out;
          z-index: 1000;
        }

        #achievement-box.visible {
          opacity: 1;
        }
        
        .hidden {
          display: none;
        }
        #game_window{
          display: flex;
          flex-direction: column;
          min-height: 597px;
        }
        #new_footer {
            margin: 0;
            padding: 0;
            margin-top: auto;
            transform: translateY(-8px); 
        }
        .inner_window_question {
            min-height: 331px;
            height: auto !important;
            display: flex;
            flex-direction: column;
        }
        .inner_inner_window {
            height: auto;
            transition: height 0.3s ease;
        }
        .inner_window_question p {
            margin: 0;
            padding: 0;
            margin-top: auto;
            transform: translateY(-4px); 
        }

        #question_form br { display: none; }

        #question_form form {
            display: grid;
            grid-template-columns: auto 1fr; 
            align-items: start;         
            row-gap: 0;
            max-width: 930px
        }

        #question_form input[type="radio"] {
            grid-column: 1;
            margin: 0;
            margin-right: -3px;
            align-self: center;           
            transform: translateY(-1px); 
        }

        #question_form input[type="radio"] + label {
            grid-column: 2;
            display: block;                  
            padding: 3px 6px; 
            margin: 0;      
            line-height: 1.2;
            border: none; 
            border-bottom: 1px solid #ccc; 
            background: #f9f9f9;
            transition: background-color .2s, border-color .2s;
            cursor: pointer;
            width: min(100%, 930px);
        }

        #question_form form > input[type="radio"]:last-of-type + label {
            border-bottom: none;
        }

        #question_form label {
            font-size: 14px;
            font-weight: 400; 
            margin: 1px; /* prevent any bottom margin */
            line-height: 1.2;
        }

        #question_form input[type="radio"]:checked + label {
            background: #EDF3F7;
            border-bottom-color: #548EAD;
        }

        #question_form input[type="radio"] + label:hover,
        #question_form input[type="radio"] + label:focus {
            font-size: 14px;
            font-weight: 400; 
            background: #f1f1f1;
        }

        @media only screen and (max-width: 768px) {
            #opponent_selection_description_window p {
                display: none !important;
            }
            .inner_window_question {
                height: auto !important;
                min-height: 0 !important;
                max-height: none !important;
                position: static !important;
                top: auto !important;
                bottom: auto !important;
                flex: 0 1 auto !important;
                align-self: auto !important;
                grid-row: auto !important;
                grid-column: auto !important;
                justify-self: auto !important;
                display: flow-root !important;  
                overflow: visible !important;
                box-sizing: border-box !important;
                max-height: 395px;
            }
            .inner_window_question > :first-child { margin-top: 0; }
            .inner_window_question > :last-child  { margin-bottom: 0; }

            .inner_window_question,
            #results_container,
            #overall_details_container,
            #main_content_area_reading,
            #inner_window_2,
            #inner_window_3,
            #inner_window_4,
            #advisors {
                font-size: 1.8em;
            }

            #inner_window_2,
            #inner_window_3 {
                height: 82%;
            }

            #headquarter {
                overflow: auto;
                font-size: 1.5em;
            }

            #inner_window_2 select,
            #inner_window_3 select,
            #inner_window_4 select {
                font-size: 1em;
                padding: 10px;
            }

            #inner_window_2 button,
            #inner_window_3 button,
            #inner_window_4 button,
            #game_window button,
            #headquarter button,
            #advisorsDiv button {
                font-size: 1em;
                line-height: 2em;
            }

            #inner_window_2,
            #inner_window_3,
            #inner_window_4 {
                overflow: auto;
            }

            #opponent_selection_description_window,
            #election_year_form,
            #candidate_description_window,
            #running_mate_description_window,
            #opponent_selection_description_window {
                height: auto;
                overflow: visible;
                line-height: 1 !important;
            }

            .person_summary#running_mate_summary p {
                line-height: 1 !important;
            }

            #title_container {
                font-size: 1.2em;
            }

            #visit_window {
                font-size: 1.8em;
                width: 90%;
                left: 5%;
            }

            .mobile-hide {
                display: none;
            }

            #drop_down_area_state {
                margin-left: auto;
                margin-right: auto;
            }

            html, body {
                height: 100%;
                margin: 0;
                padding: 0;
            }
            body {
                display: flex;
                flex-direction: column;
                min-height: 100vh;
            }

            #main_content_area_reading {
                display: flex;
                flex-direction: column;
                min-height: 100vh;
                min-height: 100dvh;
                flex: 1 1 auto;
            }

            #game_window {
                flex: 1 1 auto;
                min-height: clamp(360px, 40vh, 597px); 
                height: auto;
                align-self: stretch;
                overflow: visible;
                box-sizing: border-box;
                background-position: center bottom;
                background-repeat: no-repeat;
                background-size: cover;
            }

            body #new_footer {
                order: 9999;                
                margin-top: auto;     
                position: static !important;   
                display: flex !important;   
                flex-wrap: nowrap !important;
                justify-content: center; 
                align-items: center;            
                gap: 10px;                    
                align-self: center !important;
                width: auto !important;
                max-width: 900px !important;
                margin: 12px auto 0 !important;
                padding-inline: 12px;
                overflow: hidden;
                box-sizing: border-box;
            }

            #new_footer img,
            #new_footer video,
            #new_footer canvas {
                max-width: 100%;    
                height: auto;      
                display: block;
                object-fit: contain; 
            }

            #new_footer {
                container-type: inline-size;
            }

            #new_footer > * {
                min-width: 0;
                flex: 0 1 auto;
            }

            #new_footer :is(p, span, a, button) {
                white-space: nowrap;               
                overflow: hidden;                  
                text-overflow: ellipsis;           
                font-size: clamp(12px, 3.2cqw, 16px);
                line-height: 1.2;
            }

            #question_form input[type="radio"] {
                width: 1.3em;
                height: 1.3em;
                margin: 0 10px 0 0;
                transform: none;
                align-self: center;
            }

            #question_form input[type="radio"] + label {
                font-size: clamp(16px, 4.2vw, 20px);
                line-height: 1.3;
                padding: 10px 12px;
                min-height: 44px;
            }

            #question_form button,
            #inner_window_2 button,
            #inner_window_3 button,
            #inner_window_4 button,
            #game_window button,
            #headquarter button,
            #advisorsDiv button {
                font-size: clamp(16px, 4.2vw, 20px);
                line-height: 1.2;
                padding: 10px 16px;
                min-height: 44px;
            }

            #question_form input[type="radio"] + label:hover,
            #question_form input[type="radio"] + label:focus {
                font-size: clamp(16px, 4.2vw, 20px);
                line-height: 1.3;
                padding: 10px 12px;
                font-weight: 400;
                background: #f1f1f1; /* only change background */
            }

            #final_results_description {
                font-size: initial !important;   
                line-height: normal !important; 
                width: auto !important;       
                max-width: 100% !important;  
            }

            #opponent_selection_description_window {
                min-height:288px;
                width:auto;
            }
        }
        `;
        
        document.head.appendChild(style);
    }
}
appendStyle();

var invisibleElement = document.createElement('div');
invisibleElement.style.display = 'none';
invisibleElement.id = 'my-invisible-element';
document.body.appendChild(invisibleElement);

e = campaignTrail_temp

var c = 80;
var storedChar = 0;
const startScreenUpdater = setInterval(function() {
	const initialButton = document.getElementById("election_id_button");
	const runningMateButton = document.getElementById("running_mate_id_button");
	const candidateButton = document.getElementById("candidate_id_button");
	const finalScreenBB = document.getElementById("opponent_selection_id_back");
	const difficultySelect = document.getElementById("difficulty_level_id");
	const finalScreenID = document.getElementById("opponent_selection_id_button");
	const modeSelection = document.getElementById("opponent_selection_description_window");
	const window = document.getElementById("inner_window_4");
	const gamemode = document.getElementById("game_options");
  const candbackb = document.getElementById("candidate_id_back");
  var selectElement = document.getElementById('candidate_id');
  var gamemodElem = document.getElementById('game_type_id');
  
  if(selectElement && !(localStorage.getItem("hasWon"))){
        for (let i = selectElement.options.length - 1; i >= 0; i--) {
            if (selectElement.options[i].value === '81') {
                selectElement.remove(i);
            }
        }
    }

	if(initialButton) { // reset theme at main menu
		document.getElementById("header").src = "https://i.imgur.com/o3dxdIc.png";
    document.forms["election_year"].querySelector("h3").innerHTML = "<span style=\"color:#BB311C; text-shadow: 2px 2px rgb(0, 0, 0);\">Act I, Scene One</span>"
    document.getElementById("election_id_button").textContent = "\"Hello?\"";
    if(c && c != 80){
      c = 80;
      storedChar = 99;
    }
	}
  
	if(runningMateButton) { // skip VP for Republican
		// if(e.candidate_id == 81) {
			console.log("clicked");
			runningMateButton.click();
		// }
	}
	if(runningMateButton) { // skip VP for Republican
		if(e.candidate_id == 81) {
			console.log("clicked");
			runningMateButton.click();
		}
	}
	if(candidateButton) { // change theme on candidate viewing
    if(candbackb){
      candbackb.remove()
    }
		c = document.getElementById("candidate_id").value;
    console.log(c + "   " + storedChar);
		if(c == 80 && storedChar != 80) {
      e.ElectionPopup = "Election night is here. Make a wish, Bobby."
      setTimeout(() => {
        document.forms["candidate"].querySelector("h3").innerHTML = "<span style=\"color:#BB311C; text-shadow: 2px 2px rgb(0, 0, 0);\">Please select your character:</span>"
        document.getElementById("header").src = "https://i.imgur.com/o3dxdIc.png";
        document.getElementById("candidate_summary").innerHTML = "<p class=\"descstats\" style=\"color:#BB321E;\">Robert Kennedy</p><span style=\"font-size:14px;\">⠀<br><span>⠀⠀⠀⠀<b style=\"color:#BB321E; font-size: 17px;\">Bobby Kennedy</b> is the President of the United States and a mass of contradictions. He is an agent of the shadows and a magnetic and hypnotizing performer. He oversaw integration of the South and is a figure of white rage. He is an anti-establishment icon and princeling. A hawkish dove. A radical liberal. A popular loner. He has no great legislative legacy, has founded no great institutions, and yet embodies in himself the possibility of redemptive change.<br><br>⠀⠀⠀⠀The performer playing this role should be able to capture Kennedy’s intensity, his adolescent, self-aggrandizing conviction that he alone must end an inherited war, heal a fractured party, undo his predecessor’s welfare system, and shepherd a nation still trying to decide if it should grow past the traumas of the previous decade or regress to an earlier age. While disguised by a constant, simmering rage, Bobby’s most essential characteristic is a deep loneliness, spurred by a fear that allowing others in will only bring him more hurt.<br><br><i>Ideal performer for this role is a male in their mid 40s in the tenor range.</i><br><br></div>";
        let descText = "• Robert Kennedy • Robert Kennedy • Robert Kennedy • Robert Kennedy • Robert Kennedy • Robert Kennedy •"
        document.documentElement.style.setProperty("--left-space", -1155 + "px");
        document.documentElement.style.setProperty("--stroke-color", "#BB321E");
        document.documentElement.style.setProperty("--text-content", `"${descText}"`);
        //document.getElementById("candidate_summary").innerHTML = "<ul><li>Role: Robert Kennedy</li>        <li>Attributes: Male, Mid 40s</li>        <li>Voice: Tenor</li>        </ul><span style=\"color:#BB321E\">Bobby Kennedy</span> is the President of the United States and a mass of contradictions. He is an agent of the shadows and a magnetic and hypnotizing performer. He oversaw integration of the South and is a figure of white rage. He is an anti-establishment icon and princeling. A hawkish dove. A radical liberal. A popular loner. He has no great legislative legacy, has founded no great institutions, and yet embodies in himself the possibility of redemptive change.<br><br>The performer playing this role should be able to capture Kennedy’s intensity, his adolescent, self-aggrandizing conviction that he alone must end an inherited war, heal a fractured party, undo his predecessor’s welfare system, and shepherd a nation still trying to decide if it should grow past the traumas of the previous decade or regress to an earlier age. While disguised by a constant, simmering rage, Bobby’s most essential characteristic is a deep loneliness, spurred by a fear that allowing others in will only bring him more hurt.<br><br></div>";
        storedChar = c;
      }, 15);
      if(playlist != rfk_playlist){
        changePlaylist(rfk_playlist);
        changePlayerStyle("https://i.imgur.com/nNt9E10.png", "#B42D1B");
        color = "#B42D1B";
        document.documentElement.style.setProperty('--slider-color', color);
        const style = document.createElement("style");
        style.textContent = `
          #player {
              border: 1px solid #C9C9C9; /* Add your desired border style */
              display: flex;
              flex-direction: row;
              height:191px;
              background-Image: url("https://i.imgur.com/nNt9E10.png");
            }
          
            #display-box {
              display: flex;
              align-items: center;
              width: 50%;
            }
          
            #cover {
              width: 176px;
              height:176px;
            }
          
            #info-container {
              display: flex;
              flex-direction: row;
              height:173px;
              width:800px;
              margin-top: 0px;
            }
            #info-container p {
              white-space: nowrap;
            }
            #info-container h3 {
              white-space: nowrap;
            }
            #controls-container {
              display: flex;
              flex-direction: column;
              align-items: center;
              margin: 10px;
              width:100%;
              padding-top:15px;
            }
            #controls {
              display: flex;
              align-items: center;
              justify-content: center;
              flex-direction: row;
              margin-left: -298px;
              margin-top: 135px;
              width: 100%;
              gap: 0px
            }
            #progress-bar-container {
              height:18px;
              width:558px;
              margin-left: -230px;
              margin-Top: -45px;
              border-radius: 5px
            }
            
            #progress-bar {
              width: 100%;
              height: 100%;
              margin-left: -29px;
              margin-Top: 124px;
              appearance: none;
              background-image: url("https://i.imgur.com/eFPTv7f.png");
              border: none; 
            }
          
            #song-info {
              margin-left: 109px;
              margin-top: 13px;
              width: 100%;
              padding:5px;
            }
            .is-vertical #volumeSlider {
              width: 173px;
            }

            #prevButton {
                width: auto;
                height: auto;
                max-width: none;
                max-height: none;
            }
            #progress-bar::-webkit-progress-bar {
                background-color: transparent; /* Background color of the progress bar */
            }
            #progress-bar::-webkit-progress-value {
                background-color: ${color}; /* Color of the progress value */
            }
            #progress-bar::-moz-progress-bar {
                background-color: ${color}; /* Color of the progress value */
            }
            #progress-bar::-ms-fill {
                background-color: ${color}; /* Color of the progress value */
            }

            .is-vertical {
              height: 173px;
              width: 30px;
              display: flex;
              justify-content: center;
              align-items: center;
              transform: rotate(-90deg); /* Rotate to make it vertical */
              transform-origin: center;
            }

            #volume-container {
              display: flex;
              flex-direction: column;
              align-items: center;
            }

            .is-vertical {
              writing-mode: rl-tb; /* bottom to top */
              appearance: none;
              width: 20px;
              height: 200px;
              display: flex;
              justify-content: center;
            }

            /* Slider base */
            #volumeSlider {
              width: 100%;
              height: 100%;
              -webkit-appearance: none;
              appearance: none;
              background: transparent;
              cursor: pointer;
              border-left: 3px solid var(--slider-color);
              border-right: 3px solid var(--slider-color);
              padding-top: 3px;
              padding-bottom: 3px;
            }

            /* Track */
            #volumeSlider::-webkit-slider-runnable-track {
              width: 100%;
              height: 100%;
              background: var(--slider-color);
              border-radius: 0px;
            }

            #volumeSlider::-moz-range-track {
              background: var(--slider-color);
              width: 100%;
              height: 100%;
              border-radius: 0px;
            }

            /* Thumb */
            #volumeSlider::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              background: var(--slider-color);
              border: none;
              width: 15px;
              height: 4px;
              margin-top: -4px;
              border-radius: 0px;
            }

            #volumeSlider::-moz-range-thumb {
              background: var(--slider-color);
              border: 1px solid var(--slider-color); 
              width: 15px;
              height: 4px;
              border-radius: 0px;
            }
          `;
        document.head.appendChild(style);
      }
		}
		else if(c == 81 && storedChar != 81) {
      e.ElectionPopup = "Election night is here. Cross your fingers, Rogers."
      setTimeout(() => {
        document.forms["candidate"].querySelector("h3").innerHTML = "<span style=\"color:#2DA3D7; text-shadow: 2px 2px rgb(0, 0, 0);\">Please select your character:</span>"
        document.getElementById("header").src = "https://i.imgur.com/8i09vEG.png";
        document.getElementById("candidate_summary").innerHTML = "<p class=\"descstats\" style=\"color:#2DA3D7;\">Rogers Morton</p><span style=\"font-size:14px;\">⠀<br><span>⠀⠀⠀⠀<b style=\"color:#2DA3D7; font-size: 17px;\">Rogers Morton</b> is the Chairman of the Republican National Committee. While he is physically imposing—standing six foot and eight inches tall—he is always trying to make himself smaller, more marginal. He does not want to be the central player in this drama of American politics. He yearns for a place outside the spotlight, in a supporting role, the chorus, or—better yet—as a mere spectator. <br><br>⠀⠀⠀⠀The performer playing this role should capture Morton’s geniality, his excessive deference for others. Highly expressive and almost childlike in his earnestness, Morton wants to fulfill his obligations to the flagging party that Nixon put him in charge of. This desire, in turn, allows him to rationalize various unsavory and dubious actions. Beneath his Boy Scout demeanor, Rogers’s most essential characteristics are his desire to be well-liked and a deep fear that people only tolerate him because he is useful.<br><br><i>Ideal performer for this role is a male in their late 50s in the bass-baritone range.</i><br><br></div>";
        let descText = "• Rogers Morton • Rogers Morton • Rogers Morton • Rogers Morton • Rogers Morton • Rogers Morton •"
        document.documentElement.style.setProperty("--left-space", -1086 + "px");
        document.documentElement.style.setProperty("--stroke-color", "#2DA3D7");
        document.documentElement.style.setProperty("--text-content", `"${descText}"`);
        //document.getElementById("candidate_summary").innerHTML = "<ul><li>Role: Rogers Morton</li><li>Attributes: Male, Later 50s</li><li>Voice: Bass-Baritone </li></ul>Rogers Morton is the Chairman of the Republican National Committee. While he is physically imposing—standing six foot and eight inches tall—he is always trying to make himself smaller, more marginal. He does not want to be the central player in this drama of American politics. He yearns for a place outside the spotlight, in a supporting role, the chorus, or—better yet—as a mere spectator. <br><br>The performer playing this role should capture Morton’s geniality, his excessive deference for others. Highly expressive and almost childlike in his earnestness, Morton wants to fulfill his obligations to the flagging party that Nixon put him in charge of. This desire, in turn, allows him to rationalize various unsavory and dubious actions. Beneath his Boy Scout demeanor, Rogers’s most essential characteristics are his desire to be well-liked and a deep fear that people only tolerate him because he is useful.<br><br></div>";
        storedChar = c;
      }, 15);
      if(playlist != rep_playlist){
        changePlaylist(rep_playlist);
        changePlayerStyle("https://i.imgur.com/8SKzKLX.png", "#02A6CF");
        color = "#02A6CF";
        document.documentElement.style.setProperty('--slider-color', color);
        const style = document.createElement("style");
        style.textContent = `
          #player {
              border: 1px solid #C9C9C9; /* Add your desired border style */
              display: flex;
              flex-direction: row;
              height:191px;
              background-Image: url("https://i.imgur.com/nNt9E10.png");
            }
          
            #display-box {
              display: flex;
              align-items: center;
              width: 50%;
            }
          
            #cover {
              width: 176px;
              height:176px;
            }
          
            #info-container {
              display: flex;
              flex-direction: row;
              height:173px;
              width:800px;
              margin-top: 0px;
            }
            #info-container p {
              white-space: nowrap;
            }
            #info-container h3 {
              white-space: nowrap;
            }
            #controls-container {
              display: flex;
              flex-direction: column;
              align-items: center;
              margin: 10px;
              width:100%;
              padding-top:15px;
            }
            #controls {
              display: flex;
              align-items: center;
              justify-content: center;
              flex-direction: row;
              margin-left: -298px;
              margin-top: 135px;
              width: 100%;
              gap: 0px
            }
            #progress-bar-container {
              height:18px;
              width:558px;
              margin-left: -230px;
              margin-Top: -45px;
              border-radius: 5px
            }
            
            #progress-bar {
              width: 100%;
              height: 100%;
              margin-left: -29px;
              margin-Top: 124px;
              appearance: none;
              background-image: url("https://i.imgur.com/eFPTv7f.png");
              border: none; 
            }
          
            #song-info {
              margin-left: 109px;
              margin-top: 13px;
              width: 100%;
              padding:5px;
            }
            .is-vertical #volumeSlider {
              width: 173px;
            }

            #prevButton {
                width: auto;
                height: auto;
                max-width: none;
                max-height: none;
            }
            #progress-bar::-webkit-progress-bar {
                background-color: transparent; /* Background color of the progress bar */
            }
            #progress-bar::-webkit-progress-value {
                background-color: ${color}; /* Color of the progress value */
            }
            #progress-bar::-moz-progress-bar {
                background-color: ${color}; /* Color of the progress value */
            }
            #progress-bar::-ms-fill {
                background-color: ${color}; /* Color of the progress value */
            }

            .is-vertical {
              height: 173px;
              width: 30px;
              display: flex;
              justify-content: center;
              align-items: center;
              transform: rotate(-90deg); /* Rotate to make it vertical */
              transform-origin: center;
            }

            #volume-container {
              display: flex;
              flex-direction: column;
              align-items: center;
            }

            .is-vertical {
              writing-mode: rl-tb; /* bottom to top */
              appearance: none;
              width: 20px;
              height: 200px;
              display: flex;
              justify-content: center;
            }

            /* Slider base */
            #volumeSlider {
              width: 100%;
              height: 100%;
              -webkit-appearance: none;
              appearance: none;
              background: transparent;
              cursor: pointer;
              border-left: 3px solid var(--slider-color);
              border-right: 3px solid var(--slider-color);
              padding-top: 3px;
              padding-bottom: 3px;
            }

            /* Track */
            #volumeSlider::-webkit-slider-runnable-track {
              width: 100%;
              height: 100%;
              background: var(--slider-color);
              border-radius: 0px;
            }

            #volumeSlider::-moz-range-track {
              background: var(--slider-color);
              width: 100%;
              height: 100%;
              border-radius: 0px;
            }

            /* Thumb */
            #volumeSlider::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              background: var(--slider-color);
              border: none;
              width: 15px;
              height: 4px;
              margin-top: -4px;
              border-radius: 0px;
            }

            #volumeSlider::-moz-range-thumb {
              background: var(--slider-color);
              border: 1px solid var(--slider-color); 
              width: 15px;
              height: 4px;
              border-radius: 0px;
            }
          `;
        document.head.appendChild(style);
      }
		}
	}
  if(gamemode){
    setTimeout(() => {
        let paragraphs = document.querySelectorAll("#opponent_selection_description_window p");
        if (paragraphs.length > 0) paragraphs[0].innerHTML = "";
        if (paragraphs.length > 2) paragraphs[2].innerHTML = "";
        if(c == 80){
          if (paragraphs.length > 1) paragraphs[1].innerHTML = "<b style=\"text-shadow: -2px 2px 6px rgba(223, 223, 217, 1);\">O’DONNELL</b>: Hey, Bob. It’s Kenneth O’Donnell. Returning your call on the uhh… upcoming cycle.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(181, 45, 28, 1);\">KENNEDY</b>: Yeah? <br><br><b style=\"text-shadow: -2px 2px 6px rgba(223, 223, 217, 1);\">O’DONNELL</b>: Rough business. You’re winning on personality right now, but, well, I’m looking at the numbers and I think the honeymoon period is over. Between the economy, Vietnam… People don’t see you as in control.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(181, 45, 28, 1);\">KENNEDY</b>: Christ. What do you suggest?<br><br><b style=\"text-shadow: -2px 2px 6px rgba(223, 223, 217, 1);\">O’DONNELL</b>: To get the numbers up? Wouldn’t hurt to get some accomplishments under your belt. Ease up on the sermons. Maybe make nice with the usual critics. Hoover. Byrd.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(181, 45, 28, 1);\">KENNEDY</b>: Mm-hm.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(223, 223, 217, 1);\">O’DONNELL</b>: Look, I’m not trying to blow smoke up your ass. Winning here will be tough.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(181, 45, 28, 1);\">KENNEDY</b>: Jack never would have had these problems, you know."
          let bgSet = document.getElementById("opponent_selection_description_window");
          if (bgSet) {
              let lastBg = "https://i.imgur.com/stTPGfB.png";
              bgSet.style.backgroundImage = 
                  `linear-gradient(to right, transparent, rgba(32, 30, 26, 1)), url(${lastBg})`;
          }
        }
        else{
          if (paragraphs.length > 1) paragraphs[1].innerHTML = "<b style=\"text-shadow: -2px 2px 6px rgba(161, 32, 32, 1);\">NIXON</b>: Rogers. It's Nixon. I've been uhhh... monitoring the situation, as it were.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(44, 161, 213, 1);\">MORTON</b>: Oh God.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(161, 32, 32, 1);\">NIXON</b>: It seems to me that the problem this cycle is two-fold. First, you have the matter of Congress. The system's rigged against Republicans. Always has been. Gumming up the works requires the party to be creative. New alliances. You know.<br><br><b style=\"text-shadow: -2px 2px 6px rgba(44, 161, 213, 1);\">MORTON</b>: And the second...?<br><br><b style=\"text-shadow: -2px 2px 6px rgba(161, 32, 32, 1);\">NIXON</b>: It's getting the nuts to play ball. Goldwater. The, uh, Buckleys. They have no... strategy... but they have the enthusiasm. They're who the party needs for a comeback. The kind of people I need for... well...<br><br><b style=\"text-shadow: -2px 2px 6px rgba(44, 161, 213, 1);\">MORTON</b>: Dick, I'm sorry, but I'm getting another call. Is there anything else?<br><br><b style=\"text-shadow: -2px 2px 6px rgba(161, 32, 32, 1);\">NIXON</b>: No. No... I... uh... You're a good man. There'll be a lot of fellows trying to take advantage of that. Just... keep the faith.";
          let bgSet = document.getElementById("opponent_selection_description_window");
          if (bgSet) {
              let lastBg = "https://i.imgur.com/1n3gWGS.png";
              bgSet.style.backgroundImage = 
                  `linear-gradient(to right, transparent, rgba(32, 30, 26, 1)), url(${lastBg})`;
          }
        }
    }, 15);
	
	if(gamemodElem) {
        for (let i = gamemodElem.options.length - 1; i >= 0; i--) {
            if (gamemodElem.options[i].value === '2') {
                gamemodElem.remove(i);
            }
        }
    }
  }
	if(finalScreenID) { // delete back button and delete the interval

		finalScreenBB.remove();
		const dropdown = document.getElementById("difficulty_level_id");

    dropdown.addEventListener("input", () => {
        e.difficultychosen = dropdown.value;
    });

		//modeSelection.remove();
		
		//window.remove();
		
		// const gameplay = document.createElement("div");
		// gameplay.className("description_window_small");
		// window.appendChild(gameplay);
				
		// if(e.candidate_id == 1001) {
		// 	const kennedyGameplay = document.createElement("p");
		// 	const node = document.createTextNode("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
		// 	kennedyGameplay.appendChild(node);
		// 	document.getElementById("gameplay").appendChild(kennedyGameplay);
		// }
		if(e.candidate_id == 81) {
      campaignTrail_temp.election_json[0].fields.advisor_url = "https://i.imgur.com/vQqeIRx.gif"
		}

		var id = e.candidate_json.map(p=>p.pk).indexOf(81)
        e.candidate_json[id].fields.first_name = ""
        e.candidate_json[id].fields.last_name = "The Republicans"
        ///campaignTrail_temp.election_json[0].fields.advisor_url = "https://i.imgur.com/vQqeIRx.gif"
		clearInterval(startScreenUpdater);
	}
}, 1);



const callback = (mutationList, observer) => {
    visitWindow = document.getElementsByClassName("overlay_window")[0];

    if(visitWindow == null || visitWindow.classList.contains("done")) {
        return;
    }
    visitWindow.classList.add("done");
    visitWindow.classList.add("window");
    let titleBar = visitWindow.querySelector("h3");
    titleBar.classList.add("title-bar");
    titleBar.classList.add("title-bar-text")
    titleBar.style.paddingLeft = "3px";
};

class Song {
  constructor(title, artist, coverLink, audioLink) {
    this.title = title;
    this.artist = artist;
    this.coverLink = coverLink;
    this.audioLink = audioLink;
  }
  getTitle() {
    return this.title;
  }

  getArtist() {
    return this.artist;
  }

  getCoverLink() {
    return this.coverLink;
  }

  getAudioLink() {
    return this.audioLink;
  }
}

class Playlist {
  constructor() {
    this.songs = [];
    this.currentSongIndex = 0;
  }

  addSong(song) {
    this.songs.push(song);
  }

  getCurrentSong() {
    return this.songs[this.currentSongIndex];
  }

  playNext() {
    this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length;
  }

  playPrevious() {
    this.currentSongIndex = (this.currentSongIndex - 1 + this.songs.length) % this.songs.length;
  }
}
window.Playlist=Playlist
window.Song=Song

function changePlaylist(newPlaylist) {
  playlist = newPlaylist;
  playlist.currentSongIndex = 0;
  updateUI(playlist);
  const audio = document.getElementById("audio");
  audio.src = playlist.getCurrentSong().audioLink;
  audio.play();
}
window.changePlaylist=changePlaylist

function updateUI(playlist) {
    const currentSong = playlist.getCurrentSong();
    var player = document.getElementById("player");
    player.querySelector("#cover").src = currentSong.getCoverLink();
    player.querySelector("#title").textContent = currentSong.getTitle();
    player.querySelector("#artist").textContent = currentSong.getArtist();
}

window.updateUI=updateUI

function setupMusicPlayer() {
  playlist = new Playlist();
  rfk_playlist = new Playlist();
  rep_playlist = new Playlist();

  const song1_RFK = new Song(
    "Dean Jones",
    "Company",
    "https://i.imgur.com/4aRIys9.png",
    "https://audio.jukehost.co.uk/1MrAYcjHVGI1ldMQoLvEFkByR0qNtldI"
  );
  const song1_REP = new Song(
    "Robert Morse",
    "I Believe in You",
    "https://i.imgur.com/Ets8X5z.png",
    "https://audio.jukehost.co.uk/mADm02cj0T8ouVlDG94zb9BxGN2yx6Tr"
  );
  
  const song2 = new Song(
    "Paul McCartney",
    "Dear Boy",
    "https://i.imgur.com/cMRraQk.png",
    "https://audio.jukehost.co.uk/ZZVLpos0tLqOCSi0CSKFdlSoAbfbfRZl"
  );

  const song3 = new Song(
    "Paul McCartney",
    "Uncle Albert/Admiral Halsey",
    "https://i.imgur.com/cMRraQk.png",
    "https://audio.jukehost.co.uk/bKLFsbsVrlir9M2QXxm27CMzdW85113U"
  );

  const song4 = new Song(
    "Al Green",
    "I'm Still in Love with You",
    "https://i.imgur.com/Pw9Jidu.png",
    "https://audio.jukehost.co.uk/Be83hVY5wR1x2xcjVLaxHguuZ2Quyy0A"
  );

  const song5 = new Song(
    "David Ruffin",
    "My Whole World Ended",
    "https://i.imgur.com/qVVtZuR.png",
    "https://audio.jukehost.co.uk/GLV4WY4TywEf4sA1n4nOdVk9zqTaWkjO"
  );

  const song6 = new Song(
    "The Moody Blues",
    "Nights In White Satin",
    "https://i.imgur.com/0FbXJ7e.png",
    "https://audio.jukehost.co.uk/UP4ZQQVhMJXrRIJEkIdoCDOAKGAPdYsB"
  );

    playlist.addSong(song1_RFK);
    playlist.addSong(song2);
    playlist.addSong(song3);
    playlist.addSong(song4);
    playlist.addSong(song5);
    playlist.addSong(song6);

    rfk_playlist.addSong(song1_RFK);
    rfk_playlist.addSong(song2);
    rfk_playlist.addSong(song3);
    rfk_playlist.addSong(song4);
    rfk_playlist.addSong(song5);
    rfk_playlist.addSong(song6);

    rep_playlist.addSong(song1_REP);
    rep_playlist.addSong(song2);
    rep_playlist.addSong(song3);
    rep_playlist.addSong(song4);
    rep_playlist.addSong(song5);
    rep_playlist.addSong(song6);
  
    const playerContainer = document.createElement("div");
    playerContainer.id = "player";
  
   const displayBox = document.createElement("div");
  displayBox.id = "display-box";
  
  const coverElement = document.createElement("img");
  coverElement.id = "cover";
  displayBox.appendChild(coverElement);
  coverElement.style.marginLeft = "10px";
  
  const infoContainer = document.createElement("div");
  infoContainer.id = "info-container";
  infoContainer.style.color = "#B42D1B"; // Set text color to white
  
  const songInfo = document.createElement("div");
  songInfo.id = "song-info";
  
  const titleElement = document.createElement("h3");
  titleElement.id = "title";
  titleElement.style.fontFamily = "Arial, sans-serif"; 
  titleElement.style.fontSize = "18px";
  titleElement.style.fontWeight = 'bold'; 
  titleElement.style.marginBottom = "1px"; 
  songInfo.appendChild(titleElement);
  
  const artistElement = document.createElement("p");
  artistElement.id = "artist";
  artistElement.style.fontFamily = "Arial, sans-serif"; 
  artistElement.style.fontSize = "28px";
  artistElement.style.fontWeight = 'bold'; 
  artistElement.style.marginTop = "1px"; 
  songInfo.appendChild(artistElement);
  
  infoContainer.appendChild(songInfo);
  displayBox.appendChild(infoContainer);
  
  playerContainer.appendChild(displayBox);
  
  const controlsContainer = document.createElement("div");
  controlsContainer.id = "controls-container";
  
  const controls = document.createElement("div");
  controls.id = "controls";

  const progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progress-bar-container";
  
    const progressBar = document.createElement("progress");
    progressBar.type = "range";
    progressBar.id = "progress-bar";
    progressBar.value = "0";
    progressBar.max = "100";
  
  
    progressBarContainer.appendChild(progressBar);
    controlsContainer.appendChild(progressBarContainer);
    playerContainer.appendChild(controlsContainer);

  const prevButton = document.createElement("img");
  prevButton.id = "prevButton";
  prevButton.src = "https://i.imgur.com/xMYtRDA.png";
  prevButton.alt = "Previous";
  prevButton.style.width = "38px"; 
  prevButton.style.height = "35px"; 
  prevButton.style.marginRight = "18px";
  //prevButton.style.marginTop = "10px"; 
  controls.appendChild(prevButton);
  
  const playPauseButton = document.createElement("img");
  playPauseButton.id = "playPauseButton";
  playPauseButton.src = "https://i.imgur.com/KRddgx9.png"; // Set the default play image
  playPauseButton.alt = "Play/Pause";
  playPauseButton.style.width = "57px"; 
  playPauseButton.style.height = "35px"; 
  controls.appendChild(playPauseButton);
  
  const nextButton = document.createElement("img");
  nextButton.id = "nextButton";
  nextButton.src = "https://i.imgur.com/4NPX2k5.png";
  nextButton.alt = "Next";
  nextButton.style.width = "38px"; 
  nextButton.style.height = "35px"; 
  nextButton.style.marginLeft = "18px";
  controls.appendChild(nextButton);
  
  controlsContainer.appendChild(controls);
  
  playPauseButton.addEventListener("click", function () {
    const audio = document.getElementById("audio");
    if (audio.paused) {
      audio.play();
      playPauseButton.src = ppBTN; // Set the pause image
    } else {
      audio.pause();
      playPauseButton.src = ppBTN_pause; 
    }
  });
  
  nextButton.addEventListener("click", function () {
    playlist.playNext();
    updateUI(playlist);
    const audio = document.getElementById("audio");
    audio.src = playlist.getCurrentSong().audioLink;
    audio.play();
  });
  
  prevButton.addEventListener("click", function () {
    playlist.playPrevious();
    updateUI(playlist);
    const audio = document.getElementById("audio");
    audio.src = playlist.getCurrentSong().audioLink;
    audio.play();
  });
  
   const volumeContainer = document.createElement("div");
      volumeContainer.style.position = "relative";
      volumeContainer.id = "volume-container";
  
      const volumeSliderContainer = document.createElement("div");
      volumeSliderContainer.classList.add("is-vertical");
      volumeSliderContainer.style.marginLeft = "0%"; // 23
      volumeSliderContainer.style.height = "0px"; // 126
  
      const volumeSlider = document.createElement("input");
      volumeSlider.type = "range";
      volumeSlider.id = "volumeSlider";
      volumeSlider.min = 0;
      volumeSlider.max = 9;
      volumeSlider.step = 1;
      volumeSlider.value = 1; // Initial volume


      volumeSlider.style.position = "absolute";
      volumeSlider.style.bottom = "-6px";
      volumeSlider.style.right = "14px"; 

      volumeSliderContainer.appendChild(volumeSlider);
  
      const volumeDisplay = document.createElement("span");
      volumeDisplay.id = "volume-display";
      volumeDisplay.style.fontWeight = 'bold'; 
      volumeDisplay.style.display = 'none';
      volumeDisplay.textContent = "1";
  
      volumeContainer.appendChild(volumeSliderContainer);
      volumeContainer.appendChild(volumeDisplay);
    
      playerContainer.appendChild(volumeContainer);
  
    gameWindow_player.insertAdjacentElement("afterend", playerContainer);
  
  
    function updateProgressBar() {
      const audio = document.getElementById("audio");
      const progress = (audio.currentTime / audio.duration) * 100;
      try{progressBar.value = progress}
      catch{}
    }
  
   
    progressBar.addEventListener("input", function () {
      const audio = document.getElementById("audio");
      const seekTime = (progressBar.value / 100) * audio.duration;
      audio.currentTime = seekTime;
    });
  
    const audio = document.createElement("audio");
    audio.id = "audio";
    audio.src = playlist.getCurrentSong().audioLink;
    audio.volume = 1/9;
  
    audio.addEventListener("timeupdate", updateProgressBar);
    audio.addEventListener("ended", function () {
        // Play the next song when the current song ends
        playlist.playNext();
        updateUI(playlist);
        audio.src = playlist.getCurrentSong().audioLink;
        audio.play();
      });
  
      let currentVolume = 1; // Initial volume
  
      volumeSlider.addEventListener("input", function () {
        currentVolume = parseInt(volumeSlider.value, 10); 
        updateVolumeDisplay();
        updateAudioVolume();
      });
  
      function updateVolumeDisplay() {
        volumeDisplay.textContent = currentVolume;
      }
  
     function updateAudioVolume() {
      const audio = document.getElementById("audio");
      audio.volume = currentVolume / 9; // Set volume between 0 and 1
    }
  
    document.body.appendChild(audio);
    audio.play();
  
    // Update the UI when the page loads
    updateUI(playlist);
  }
  function changePlayerStyle(bgImage, txtColor) {
      
      const progBar_BG = document.getElementById("progress-bar");
      const prevBTN_src = document.getElementById("prevButton");
      const ppBTN_src = document.getElementById("playPauseButton");
      const ffBTN_src = document.getElementById("nextButton");

      const playerElement = document.getElementById("player");
      playerElement.style.backgroundImage = `url("${bgImage}")`;
        
      const infoContainer = document.getElementById("info-container");
      infoContainer.style.color = txtColor;

      if(bgImage == "https://i.imgur.com/8SKzKLX.png"){

        progBar_BG.style.backgroundImage = `url("${"https://i.imgur.com/rnjhNUP.png"}")`;
        prevBTN_src.src = "https://i.imgur.com/ve5zlYr.png";
        ppBTN_src.src = "https://i.imgur.com/JvAtC7d.png";
        ffBTN_src.src = "https://i.imgur.com/AEr4q3y.png";

        ppBTN = "https://i.imgur.com/JvAtC7d.png";
        ppBTN_pause = "https://i.imgur.com/XbvsrNf.png";
      }
      else{
        
        progBar_BG.style.backgroundImage = `url("${"https://i.imgur.com/eFPTv7f.png"}")`;
        prevBTN_src.src = "https://i.imgur.com/JacXKcT.png";
        ppBTN_src.src = "https://i.imgur.com/KRddgx9.png";
        ffBTN_src.src = "https://i.imgur.com/btmG7j2.png";

        ppBTN = "https://i.imgur.com/KRddgx9.png";
        ppBTN_pause = "https://i.imgur.com/IO44pbG.png";
      }

  }

  var color = "#B42D1B";
  document.documentElement.style.setProperty('--slider-color', color);
  const style = document.createElement("style");
  style.textContent = `
  #player {
      border: 1px solid #C9C9C9; /* Add your desired border style */
      display: flex;
      flex-direction: row;
      height:191px;
      background-Image: url("https://i.imgur.com/nNt9E10.png");
    }
  
    #display-box {
      display: flex;
      align-items: center;
      width: 50%;
    }
  
    #cover {
      width: 176px;
      height:176px;
    }
  
    #info-container {
      display: flex;
      flex-direction: row;
      height:173px;
      width:800px;
      margin-top: 0px;
    }
    #info-container p {
      white-space: nowrap;
    }
    #info-container h3 {
      white-space: nowrap;
    }
    #controls-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: 10px;
      width:100%;
      padding-top:15px;
    }
    #controls {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: row;
      margin-left: -298px;
      margin-top: 135px;
      width: 100%;
      gap: 0px
    }
    #progress-bar-container {
      height:18px;
      width:558px;
      margin-left: -230px;
      margin-Top: -45px;
      border-radius: 5px
    }
    
    #progress-bar {
      width: 100%;
      height: 100%;
      margin-left: -29px;
      margin-Top: 124px;
      appearance: none;
      background-image: url("https://i.imgur.com/eFPTv7f.png");
      border: none; 
    }
  
    #song-info {
      margin-left: 109px;
      margin-top: 13px;
      width: 100%;
      padding:5px;
    }
    .is-vertical #volumeSlider {
      width: 173px;
    }

    #prevButton {
        width: auto;
        height: auto;
        max-width: none;
        max-height: none;
    }
    #progress-bar::-webkit-progress-bar {
        background-color: transparent; /* Background color of the progress bar */
    }
    #progress-bar::-webkit-progress-value {
        background-color: ${color}; /* Color of the progress value */
    }
    #progress-bar::-moz-progress-bar {
        background-color: ${color}; /* Color of the progress value */
    }
    #progress-bar::-ms-fill {
        background-color: ${color}; /* Color of the progress value */
    }

    .is-vertical {
      height: 173px;
      width: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
      transform: rotate(-90deg); /* Rotate to make it vertical */
      transform-origin: center;
    }

    #volume-container {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .is-vertical {
      writing-mode: rl-tb; /* bottom to top */
      appearance: none;
      width: 20px;
      height: 200px;
      display: flex;
      justify-content: center;
    }

    /* Slider base */
    #volumeSlider {
      width: 100%;
      height: 100%;
      -webkit-appearance: none;
      appearance: none;
      background: transparent;
      cursor: pointer;
      border-left: 3px solid var(--slider-color);
      border-right: 3px solid var(--slider-color);
      padding-top: 3px;
      padding-bottom: 3px;
    }

    /* Track */
    #volumeSlider::-webkit-slider-runnable-track {
      width: 100%;
      height: 100%;
      background: var(--slider-color);
      border-radius: 0px;
    }

    #volumeSlider::-moz-range-track {
      background: var(--slider-color);
      width: 100%;
      height: 100%;
      border-radius: 0px;
    }

    /* Thumb */
    #volumeSlider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      background: var(--slider-color);
      border: none;
      width: 15px;
      height: 4px;
      margin-top: -4px;
      border-radius: 0px;
    }

    #volumeSlider::-moz-range-thumb {
      background: var(--slider-color);
      border: 1px solid var(--slider-color); 
      width: 15px;
      height: 4px;
      border-radius: 0px;
    }
  `;
  document.head.appendChild(style);
  
  const gameWindow_player = document.getElementById("game_window");
  //use this function directly or put it in an event listener to start the music on the press of a certain button
  setupMusicPlayer();
  changePlaylist(rfk_playlist);
  changePlayerStyle("https://i.imgur.com/nNt9E10.png", "#B42D1B");
  }
  var changeGameDisp = (hide) => {
    disp = "";
    if (hide) {
      disp = "none";
    }
    document.getElementsByClassName("inner_window_w_desc")[0].style.display = disp
  };

  function addAltColorDropDown() {
    var difficultyDiv = document.getElementById("difficulty_level");
    if (difficultyDiv && !document.getElementById("AltColorsCheckbox")){
      var altColorsForm = document.createElement("form");
      altColorsForm.name = "realistic_polls_selection";
      var AltColorsHeader = document.createElement("h3");
      AltColorsHeader.textContent = "⠀⠀Alt. Colors⠀⠀";
      altColorsForm.appendChild(AltColorsHeader);
      var AltColorsCheckbox = document.createElement("input");
      AltColorsCheckbox.type = "checkbox";
      AltColorsCheckbox.id = "AltColorsCheckbox";
      AltColorsCheckbox.checked = e.altcolors;
      altColorsForm.appendChild(AltColorsCheckbox);
      difficultyDiv.appendChild(altColorsForm);
      difficultyDiv.style.display = "flex";
      difficultyDiv.style.flexDirection = "row";
      difficultyDiv.style.justifyContent = "center"; 
      difficultyDiv.style.alignItems = "center"; 

      AltColorsCheckbox.addEventListener("change", function() {
          e.altcolors = this.checked;
          if(e.altcolors == true){
            if(e.candidate_id == 81) {
              document.getElementById("header").src = "https://i.imgur.com/7ULxFwo.png";
              changePlayerStyle("https://i.imgur.com/nNt9E10.png", "#B42D1B");
              color = "#B42D1B";
              document.documentElement.style.setProperty('--slider-color', color);
              const style = document.createElement("style");
              style.textContent = `
                #player {
                    border: 1px solid #C9C9C9; /* Add your desired border style */
                    display: flex;
                    flex-direction: row;
                    height:191px;
                    background-Image: url("https://i.imgur.com/nNt9E10.png");
                  }
                
                  #display-box {
                    display: flex;
                    align-items: center;
                    width: 50%;
                  }
                
                  #cover {
                    width: 176px;
                    height:176px;
                  }
                
                  #info-container {
                    display: flex;
                    flex-direction: row;
                    height:173px;
                    width:800px;
                    margin-top: 0px;
                  }
                  #info-container p {
                    white-space: nowrap;
                  }
                  #info-container h3 {
                    white-space: nowrap;
                  }
                  #controls-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin: 10px;
                    width:100%;
                    padding-top:15px;
                  }
                  #controls {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: row;
                    margin-left: -298px;
                    margin-top: 135px;
                    width: 100%;
                    gap: 0px
                  }
                  #progress-bar-container {
                    height:18px;
                    width:558px;
                    margin-left: -230px;
                    margin-Top: -45px;
                    border-radius: 5px
                  }
                  
                  #progress-bar {
                    width: 100%;
                    height: 100%;
                    margin-left: -29px;
                    margin-Top: 124px;
                    appearance: none;
                    background-image: url("https://i.imgur.com/eFPTv7f.png");
                    border: none; 
                  }
                
                  #song-info {
                    margin-left: 109px;
                    margin-top: 13px;
                    width: 100%;
                    padding:5px;
                  }
                  .is-vertical #volumeSlider {
                    width: 173px;
                  }

                  #prevButton {
                      width: auto;
                      height: auto;
                      max-width: none;
                      max-height: none;
                  }
                  #progress-bar::-webkit-progress-bar {
                      background-color: transparent; /* Background color of the progress bar */
                  }
                  #progress-bar::-webkit-progress-value {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-moz-progress-bar {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-ms-fill {
                      background-color: ${color}; /* Color of the progress value */
                  }

                  .is-vertical {
                    height: 173px;
                    width: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform: rotate(-90deg); /* Rotate to make it vertical */
                    transform-origin: center;
                  }

                  #volume-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  }

                  .is-vertical {
                    writing-mode: rl-tb; /* bottom to top */
                    appearance: none;
                    width: 20px;
                    height: 200px;
                    display: flex;
                    justify-content: center;
                  }

                  /* Slider base */
                  #volumeSlider {
                    width: 100%;
                    height: 100%;
                    -webkit-appearance: none;
                    appearance: none;
                    background: transparent;
                    cursor: pointer;
                    border-left: 3px solid var(--slider-color);
                    border-right: 3px solid var(--slider-color);
                    padding-top: 3px;
                    padding-bottom: 3px;
                  }

                  /* Track */
                  #volumeSlider::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 100%;
                    background: var(--slider-color);
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-track {
                    background: var(--slider-color);
                    width: 100%;
                    height: 100%;
                    border-radius: 0px;
                  }

                  /* Thumb */
                  #volumeSlider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    background: var(--slider-color);
                    border: none;
                    width: 15px;
                    height: 4px;
                    margin-top: -4px;
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-thumb {
                    background: var(--slider-color);
                    border: 1px solid var(--slider-color); 
                    width: 15px;
                    height: 4px;
                    border-radius: 0px;
                  }
                `;
              document.head.appendChild(style);
            }
            else{
              e.kennedyPic = "https://i.imgur.com/EhC1mtT.png"
              document.getElementById("header").src = "https://i.imgur.com/Vzxjx7V.png";
              changePlayerStyle("https://i.imgur.com/8SKzKLX.png", "#02A6CF");
              color = "#02A6CF";
              document.documentElement.style.setProperty('--slider-color', color);
              const style = document.createElement("style");
              style.textContent = `
                #player {
                    border: 1px solid #C9C9C9; /* Add your desired border style */
                    display: flex;
                    flex-direction: row;
                    height:191px;
                    background-Image: url("https://i.imgur.com/nNt9E10.png");
                  }
                
                  #display-box {
                    display: flex;
                    align-items: center;
                    width: 50%;
                  }
                
                  #cover {
                    width: 176px;
                    height:176px;
                  }
                
                  #info-container {
                    display: flex;
                    flex-direction: row;
                    height:173px;
                    width:800px;
                    margin-top: 0px;
                  }
                  #info-container p {
                    white-space: nowrap;
                  }
                  #info-container h3 {
                    white-space: nowrap;
                  }
                  #controls-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin: 10px;
                    width:100%;
                    padding-top:15px;
                  }
                  #controls {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: row;
                    margin-left: -298px;
                    margin-top: 135px;
                    width: 100%;
                    gap: 0px
                  }
                  #progress-bar-container {
                    height:18px;
                    width:558px;
                    margin-left: -230px;
                    margin-Top: -45px;
                    border-radius: 5px
                  }
                  
                  #progress-bar {
                    width: 100%;
                    height: 100%;
                    margin-left: -29px;
                    margin-Top: 124px;
                    appearance: none;
                    background-image: url("https://i.imgur.com/eFPTv7f.png");
                    border: none; 
                  }
                
                  #song-info {
                    margin-left: 109px;
                    margin-top: 13px;
                    width: 100%;
                    padding:5px;
                  }
                  .is-vertical #volumeSlider {
                    width: 173px;
                  }

                  #prevButton {
                      width: auto;
                      height: auto;
                      max-width: none;
                      max-height: none;
                  }
                  #progress-bar::-webkit-progress-bar {
                      background-color: transparent; /* Background color of the progress bar */
                  }
                  #progress-bar::-webkit-progress-value {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-moz-progress-bar {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-ms-fill {
                      background-color: ${color}; /* Color of the progress value */
                  }

                  .is-vertical {
                    height: 173px;
                    width: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform: rotate(-90deg); /* Rotate to make it vertical */
                    transform-origin: center;
                  }

                  #volume-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  }

                  .is-vertical {
                    writing-mode: rl-tb; /* bottom to top */
                    appearance: none;
                    width: 20px;
                    height: 200px;
                    display: flex;
                    justify-content: center;
                  }

                  /* Slider base */
                  #volumeSlider {
                    width: 100%;
                    height: 100%;
                    -webkit-appearance: none;
                    appearance: none;
                    background: transparent;
                    cursor: pointer;
                    border-left: 3px solid var(--slider-color);
                    border-right: 3px solid var(--slider-color);
                    padding-top: 3px;
                    padding-bottom: 3px;
                  }

                  /* Track */
                  #volumeSlider::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 100%;
                    background: var(--slider-color);
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-track {
                    background: var(--slider-color);
                    width: 100%;
                    height: 100%;
                    border-radius: 0px;
                  }

                  /* Thumb */
                  #volumeSlider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    background: var(--slider-color);
                    border: none;
                    width: 15px;
                    height: 4px;
                    margin-top: -4px;
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-thumb {
                    background: var(--slider-color);
                    border: 1px solid var(--slider-color); 
                    width: 15px;
                    height: 4px;
                    border-radius: 0px;
                  }
                `;
              document.head.appendChild(style);
            }
          }
          if(e.altcolors == false){
            if(e.candidate_id == 81){
              document.getElementById("header").src = "https://i.imgur.com/8i09vEG.png";
              changePlayerStyle("https://i.imgur.com/8SKzKLX.png", "#02A6CF");
              color = "#02A6CF";
              document.documentElement.style.setProperty('--slider-color', color);
              const style = document.createElement("style");
              style.textContent = `
                #player {
                    border: 1px solid #C9C9C9; /* Add your desired border style */
                    display: flex;
                    flex-direction: row;
                    height:191px;
                    background-Image: url("https://i.imgur.com/nNt9E10.png");
                  }
                
                  #display-box {
                    display: flex;
                    align-items: center;
                    width: 50%;
                  }
                
                  #cover {
                    width: 176px;
                    height:176px;
                  }
                
                  #info-container {
                    display: flex;
                    flex-direction: row;
                    height:173px;
                    width:800px;
                    margin-top: 0px;
                  }
                  #info-container p {
                    white-space: nowrap;
                  }
                  #info-container h3 {
                    white-space: nowrap;
                  }
                  #controls-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin: 10px;
                    width:100%;
                    padding-top:15px;
                  }
                  #controls {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: row;
                    margin-left: -298px;
                    margin-top: 135px;
                    width: 100%;
                    gap: 0px
                  }
                  #progress-bar-container {
                    height:18px;
                    width:558px;
                    margin-left: -230px;
                    margin-Top: -45px;
                    border-radius: 5px
                  }
                  
                  #progress-bar {
                    width: 100%;
                    height: 100%;
                    margin-left: -29px;
                    margin-Top: 124px;
                    appearance: none;
                    background-image: url("https://i.imgur.com/eFPTv7f.png");
                    border: none; 
                  }
                
                  #song-info {
                    margin-left: 109px;
                    margin-top: 13px;
                    width: 100%;
                    padding:5px;
                  }
                  .is-vertical #volumeSlider {
                    width: 173px;
                  }

                  #prevButton {
                      width: auto;
                      height: auto;
                      max-width: none;
                      max-height: none;
                  }
                  #progress-bar::-webkit-progress-bar {
                      background-color: transparent; /* Background color of the progress bar */
                  }
                  #progress-bar::-webkit-progress-value {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-moz-progress-bar {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-ms-fill {
                      background-color: ${color}; /* Color of the progress value */
                  }

                  .is-vertical {
                    height: 173px;
                    width: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform: rotate(-90deg); /* Rotate to make it vertical */
                    transform-origin: center;
                  }

                  #volume-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  }

                  .is-vertical {
                    writing-mode: rl-tb; /* bottom to top */
                    appearance: none;
                    width: 20px;
                    height: 200px;
                    display: flex;
                    justify-content: center;
                  }

                  /* Slider base */
                  #volumeSlider {
                    width: 100%;
                    height: 100%;
                    -webkit-appearance: none;
                    appearance: none;
                    background: transparent;
                    cursor: pointer;
                    border-left: 3px solid var(--slider-color);
                    border-right: 3px solid var(--slider-color);
                    padding-top: 3px;
                    padding-bottom: 3px;
                  }

                  /* Track */
                  #volumeSlider::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 100%;
                    background: var(--slider-color);
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-track {
                    background: var(--slider-color);
                    width: 100%;
                    height: 100%;
                    border-radius: 0px;
                  }

                  /* Thumb */
                  #volumeSlider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    background: var(--slider-color);
                    border: none;
                    width: 15px;
                    height: 4px;
                    margin-top: -4px;
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-thumb {
                    background: var(--slider-color);
                    border: 1px solid var(--slider-color); 
                    width: 15px;
                    height: 4px;
                    border-radius: 0px;
                  }
                `;
              document.head.appendChild(style);
            }
            else{
              e.kennedyPic = "https://i.imgur.com/7Tljgem.png"
              document.getElementById("header").src = "https://i.imgur.com/o3dxdIc.png";
              changePlayerStyle("https://i.imgur.com/nNt9E10.png", "#B42D1B");
              color = "#B42D1B";
              document.documentElement.style.setProperty('--slider-color', color);
              const style = document.createElement("style");
              style.textContent = `
                #player {
                    border: 1px solid #C9C9C9; /* Add your desired border style */
                    display: flex;
                    flex-direction: row;
                    height:191px;
                    background-Image: url("https://i.imgur.com/nNt9E10.png");
                  }
                
                  #display-box {
                    display: flex;
                    align-items: center;
                    width: 50%;
                  }
                
                  #cover {
                    width: 176px;
                    height:176px;
                  }
                
                  #info-container {
                    display: flex;
                    flex-direction: row;
                    height:173px;
                    width:800px;
                    margin-top: 0px;
                  }
                  #info-container p {
                    white-space: nowrap;
                  }
                  #info-container h3 {
                    white-space: nowrap;
                  }
                  #controls-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin: 10px;
                    width:100%;
                    padding-top:15px;
                  }
                  #controls {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: row;
                    margin-left: -298px;
                    margin-top: 135px;
                    width: 100%;
                    gap: 0px
                  }
                  #progress-bar-container {
                    height:18px;
                    width:558px;
                    margin-left: -230px;
                    margin-Top: -45px;
                    border-radius: 5px
                  }
                  
                  #progress-bar {
                    width: 100%;
                    height: 100%;
                    margin-left: -29px;
                    margin-Top: 124px;
                    appearance: none;
                    background-image: url("https://i.imgur.com/eFPTv7f.png");
                    border: none; 
                  }
                
                  #song-info {
                    margin-left: 109px;
                    margin-top: 13px;
                    width: 100%;
                    padding:5px;
                  }
                  .is-vertical #volumeSlider {
                    width: 173px;
                  }

                  #prevButton {
                      width: auto;
                      height: auto;
                      max-width: none;
                      max-height: none;
                  }
                  #progress-bar::-webkit-progress-bar {
                      background-color: transparent; /* Background color of the progress bar */
                  }
                  #progress-bar::-webkit-progress-value {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-moz-progress-bar {
                      background-color: ${color}; /* Color of the progress value */
                  }
                  #progress-bar::-ms-fill {
                      background-color: ${color}; /* Color of the progress value */
                  }

                  .is-vertical {
                    height: 173px;
                    width: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    transform: rotate(-90deg); /* Rotate to make it vertical */
                    transform-origin: center;
                  }

                  #volume-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  }

                  .is-vertical {
                    writing-mode: rl-tb; /* bottom to top */
                    appearance: none;
                    width: 20px;
                    height: 200px;
                    display: flex;
                    justify-content: center;
                  }

                  /* Slider base */
                  #volumeSlider {
                    width: 100%;
                    height: 100%;
                    -webkit-appearance: none;
                    appearance: none;
                    background: transparent;
                    cursor: pointer;
                    border-left: 3px solid var(--slider-color);
                    border-right: 3px solid var(--slider-color);
                    padding-top: 3px;
                    padding-bottom: 3px;
                  }

                  /* Track */
                  #volumeSlider::-webkit-slider-runnable-track {
                    width: 100%;
                    height: 100%;
                    background: var(--slider-color);
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-track {
                    background: var(--slider-color);
                    width: 100%;
                    height: 100%;
                    border-radius: 0px;
                  }

                  /* Thumb */
                  #volumeSlider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    background: var(--slider-color);
                    border: none;
                    width: 15px;
                    height: 4px;
                    margin-top: -4px;
                    border-radius: 0px;
                  }

                  #volumeSlider::-moz-range-thumb {
                    background: var(--slider-color);
                    border: 1px solid var(--slider-color); 
                    width: 15px;
                    height: 4px;
                    border-radius: 0px;
                  }
                `;
              document.head.appendChild(style);
            }
          }
      });
    }
  }

let lastKey = null;
e.colorBlind = false;

document.addEventListener('keydown', function(event) {
  if (lastKey === 'c' && event.key === 'b') {
    e.colorBlind = true
    lastKey = null;
  } 
  else {
    lastKey = event.key;
  }
});

campaignTrail_temp.achievements = {
  "Fidelity<br>⠀" : {
    "image" : "https://i.imgur.com/3kWc1Q4.png",
    "description" : "Win re-election with Long by your side.",
    "cannotBeCheated" : true
  },
  "Obedience<br>⠀" : {
    "image" : "https://i.imgur.com/sAqWotP.png",
    "description" : "Win re-election with the assistance of Mephistopheles.",
    "cannotBeCheated" : true
  },  
  "Principalities<br>⠀" : {
    "image" : "https://i.imgur.com/MX1Lmzb.png",
    "description" : "Defeat Nelson Rockefeller.",
    "cannotBeCheated" : true
  },
  "Virtues<br>⠀" : {
    "image" : "https://i.imgur.com/43ulV7K.png",
    "description" : "Defeat Chuck Percy.",
    "cannotBeCheated" : true
  },
  "Powers<br>⠀" : {
    "image" : "https://i.imgur.com/N5JTglP.png",
    "description" : "Defeat Barry Goldwater.",
    "cannotBeCheated" : true
  },
  "Cherubim<br>⠀" : {
    "image" : "https://i.imgur.com/sVvGpRZ.png",
    "description" : "Defeat John Lindsay.",
    "cannotBeCheated" : true
  },
  "Angels<br>⠀" : {
    "image" : "https://i.imgur.com/6mldUV3.png",
    "description" : "Defeat Ted Agnew.",
    "cannotBeCheated" : true
  },
  "Archangels<br>⠀" : {
    "image" : "https://i.imgur.com/gbRcOgf.png",
    "description" : "Defeat Ronald Reagan.",
    "cannotBeCheated" : true
  },
  "Dominions<br>⠀" : {
    "image" : "https://i.imgur.com/nyJa6Gb.png",
    "description" : "Defeat Sam Yorty.",
    "cannotBeCheated" : true
  },
  "Thrones<br>⠀" : {
    "image" : "https://i.imgur.com/1CSzJlA.png",
    "description" : "Defeat Richard Nixon.",
    "cannotBeCheated" : true
  },
  "Seraphim<br>⠀" : {
    "image" : "https://i.imgur.com/xrrrsBi.png",
    "description" : "Defeat the husk.",
    "cannotBeCheated" : true
  },
  "Harrowing of Hell" : {
    "image" : "https://i.imgur.com/Wdh1bIL.png",
    "description" : "Withdraw from Vietnam.",
    "cannotBeCheated" : true
  },
  "Magisterium<br>⠀" : {
    "image" : "https://i.imgur.com/dGnULOe.png",
    "description" : "Tame the nation's security organizations.",
    "cannotBeCheated" : true
  },
  "Foot of the Blessed Virgin" : {
    "image" : "https://i.imgur.com/7i7MBgw.png",
    "description" : "Wag the dog.",
    "cannotBeCheated" : true
  },
  "Barabbas<br>⠀" : {
    "image" : "https://i.imgur.com/fdwqBd9.png",
    "description" : "Deliver justice to your Republican opponent.",
    "cannotBeCheated" : true
  },
  "Metanoia<br>⠀" : {
    "image" : "https://i.imgur.com/UkVJJmh.png",
    "description" : "Win re-relection with no one against you.",
    "cannotBeCheated" : true
  },
  "Sword of St. Michael" : {
    "image" : "https://i.imgur.com/sPeg643.png",
    "description" : "Banish evil.",
    "cannotBeCheated" : true
  },  
  "Prudence<br>⠀" : {
    "image" : "https://i.imgur.com/PhXvD4I.png",
    "description" : "Win despite Vietnam falling.",
    "cannotBeCheated" : true
  },
  "Fortitude<br>⠀" : {
    "image" : "https://i.imgur.com/NM9PjUe.png",
    "description" : "Win despite economic calamity.",
    "cannotBeCheated" : true
  },
  "Temperance<br>⠀" : {
    "image" : "https://i.imgur.com/Y7k7iir.png",
    "description" : "Live to fight for today.",
    "cannotBeCheated" : true
  },
  "Justice<br>⠀" : {
    "image" : "https://i.imgur.com/lIgerk7.png",
    "description" : "Face punishment in the wake of national malaise.",
    "cannotBeCheated" : true
  },
  "Kenosis<br>⠀" : {
    "image" : "https://i.imgur.com/K0EKhYu.png",
    "description" : "Get what you want.",
    "cannotBeCheated" : true
  },
  "Cleansing of the Temple" : {
    "image" : "https://i.imgur.com/pyiQrLp.png",
    "description" : "Expose the national mystery.",
    "cannotBeCheated" : true
  },
  "Armageddon<br>⠀" : {
    "image" : "https://i.imgur.com/pD5uVgi.png",
    "description" : "Lose the nation.",
    "cannotBeCheated" : true
  },
  "Assumption of the Virgin" : {
    "image" : "https://i.imgur.com/ULde6i0.png",
    "description" : "Win on Challenge Mode.",
    "cannotBeCheated" : true
  },
  "Salvation<br>⠀" : {
    "image" : "https://i.imgur.com/fudg5vu.png",
    "description" : "Complete The File.",
    "cannotBeCheated" : true
  },
  // Republican achievements

  "Friend of Aeolos<br>⠀" : {
    "image" : "https://i.imgur.com/sUWbONL.png",
    "description" : "Shephard a candidate through the primaries.",
    "cannotBeCheated" : true
  },
  "Hated by Aeolos<br>⠀" : {
    "image" : "https://i.imgur.com/mCXnIxd.png",
    "description" : "Organize a last minute campaign.",
    "cannotBeCheated" : true
  },
  "Calypso<br>⠀" : {
    "image" : "https://i.imgur.com/6DNuDxe.png",
    "description" : "Win as Nelson Rockefeller.",
    "cannotBeCheated" : true
  },
  "Penelope<br>⠀" : {
    "image" : "https://i.imgur.com/7Z1W61i.png",
    "description" : "Win as Chuck Percy.",
    "cannotBeCheated" : true
  },
  "Lotophages<br>⠀" : {
    "image" : "https://i.imgur.com/OoGJRnF.png",
    "description" : "Win as Barry Goldwater.",
    "cannotBeCheated" : true
  },
  "Polyphemus<br>⠀" : {
    "image" : "https://i.imgur.com/QWw4dnw.png",
    "description" : "Win as Ronald Reagan.",
    "cannotBeCheated" : true
  },
  "Scylla<br>⠀" : {
    "image" : "https://i.imgur.com/CUHX5at.png",
    "description" : "Win as John Lindsay.",
    "cannotBeCheated" : true
  },
  "Charybdis<br>⠀" : {
    "image" : "https://i.imgur.com/dAd6uDX.png",
    "description" : "Win as Spiro Agnew.",
    "cannotBeCheated" : true
  },
  "Siren<br>⠀" : {
    "image" : "https://i.imgur.com/ljU5neT.png",
    "description" : "Win as Sam Yorty.",
    "cannotBeCheated" : true
  },
  "Skia<br>⠀" : {
    "image" : "https://i.imgur.com/HQxGbEe.png",
    "description" : "Win as Richard Nixon.",
    "cannotBeCheated" : true
  },
  "Circe<br>⠀" : {
    "image" : "https://i.imgur.com/ArYSzvV.png",
    "description" : "Win with the national mystery.",
    "cannotBeCheated" : true
  },
  "Nekyia<br>⠀" : {
    "image" : "https://i.imgur.com/ojemy9h.png",
    "description" : "Win despite crushing power.",
    "cannotBeCheated" : true
  },
  "Eurymachus<br>⠀" : {
    "image" : "https://i.imgur.com/LCMb9Ho.png",
    "description" : "Win despite a disaster.",
    "cannotBeCheated" : true
  },
  "Tied to the Mast<br>⠀" : {
    "image" : "https://i.imgur.com/FYmqDcw.png",
    "description" : "Turn down the tempters and win.",
    "cannotBeCheated" : true
  },
}


REPtooltipList = [
  {searchString: "It is not a fair world.", explanationText: "<img src=https://i.imgur.com/7yHh0cM.png>."},
  {searchString: "Chesapeake Bay", explanationText: "<img src=https://i.imgur.com/ERopfXB.png> Quiet spot."},
  {searchString: "Chesapeake", explanationText: "<img src=https://i.imgur.com/ERopfXB.png> Quiet spot."},
  {searchString: "Bobby Kennedy", explanationText: "<img src=https://i.imgur.com/cQ9VKv8.png> The President."},
  {searchString: "Robert Kennedy", explanationText: "<img src=https://i.imgur.com/cQ9VKv8.png> The President."},
  {searchString: "Bobby", explanationText: "<img src=https://i.imgur.com/cQ9VKv8.png> The President."},
  {searchString: "Rockefellers, Du Ponts", explanationText: "<img src=https://i.imgur.com/g8w5A9K.png> That clinking-clanking sound."},
  {searchString: "Mac", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Secretary of Defense, still."},
  {searchString: "McNamara", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Secretary of Defense, still."},
  {searchString: "Robert McNamara", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Secretary of Defense, still."},
  {searchString: "Mason-Dixon", explanationText: "<img src=https://i.imgur.com/QayTQnh.png> The old-er boys club."},
  {searchString: "Clarke Reed", explanationText: "<img src=https://i.imgur.com/9bQ26uR.png> Changing the map."},
  {searchString: "Those headliners are something", explanationText: "<img src=https://i.imgur.com/gbdhk9J.png> The smart ones."},
  {searchString: "Eagle Forum", explanationText: "<img src=https://i.imgur.com/L9hccXl.png> Siren."},
  {searchString: "Schlafly", explanationText: "<img src=https://i.imgur.com/L9hccXl.png> Siren."},
  {searchString: "Phyllis Schlafly", explanationText: "<img src=https://i.imgur.com/L9hccXl.png> Siren."},
  {searchString: "Kissinger", explanationText: "<img src=https://i.imgur.com/CF5FryM.png> One of Rockefeller's."},
  {searchString: "Henry Kissinger", explanationText: "<img src=https://i.imgur.com/CF5FryM.png> One of Rockefeller's."},
  {searchString: "Dr. Kissinger", explanationText: "<img src=https://i.imgur.com/CF5FryM.png> One of Rockefeller's."},
  {searchString: "The National Review", explanationText: "<img src=https://i.imgur.com/KYSvzDK.png> An idea of an intellectual."},
  {searchString: "Buckley", explanationText: "<img src=https://i.imgur.com/KYSvzDK.png> An idea of an intellectual."},
  {searchString: "William F. Buckley", explanationText: "<img src=https://i.imgur.com/KYSvzDK.png> An idea of an intellectual."},
  {searchString: "Joseph P. Kennedy, Sr.", explanationText: "<img src=https://i.imgur.com/OQ62Yyw.png> The patriarch."},
  {searchString: "Saturday Night Specials", explanationText: "<img src=https://i.imgur.com/cgYGWGY.png> The patriarch."},
  {searchString: "The National Rifle Association ", explanationText: "<img src=https://i.imgur.com/SsHxPg6.png> Getting a bit crazy."},
  {searchString: "Roman Hruska", explanationText: "<img src=https://i.imgur.com/IpKkSeK.png> Not in the running."},
  {searchString: "Hruska", explanationText: "<img src=https://i.imgur.com/IpKkSeK.png> Not in the running. Thankfully."},
  {searchString: "Lyndon Johnson", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "Lyndon", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "Johnny Carson", explanationText: "<img src=https://i.imgur.com/pTgcPxL.png> Host of The Tonight Show."},
  {searchString: "Hoover", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Breathing down our necks. Keeps us safe."},
  {searchString: "J. Edgar Hoover", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Breathing down our necks. Keeps us safe."},
  {searchString: "Pat", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Has a few good points."},
  {searchString: "Daniel P. Moynihan", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Has a few good points."},
  {searchString: "Moynihan", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Has a few good points."},
  {searchString: "Shriver", explanationText: "<img src=https://i.imgur.com/la7nTlI.png> Just another Kennedy stooge."},
  {searchString: "Sargent Shriver", explanationText: "<img src=https://i.imgur.com/la7nTlI.png> Just another Kennedy stooge."},
  {searchString: "Wallace", explanationText: "<img src=https://i.imgur.com/1vblYnp.png> Can be a bit harsh."},
  {searchString: "George Wallace", explanationText: "<img src=https://i.imgur.com/1vblYnp.png> Can be a bit harsh."},
  {searchString: "Kỳ", explanationText: "<img src=https://i.imgur.com/jMnwPCu.png> Worth backing."},
  {searchString: "Saigon", explanationText: "<img src=https://i.imgur.com/zZ4jae2.png> Our boys."},
  {searchString: "South Vietnam", explanationText: "<img src=https://i.imgur.com/zZ4jae2.png> Our boys."},
  {searchString: "Connally", explanationText: "<img src=https://i.imgur.com/GEGo0ry.png> Not a true believer in whatever Kennedy is spewing."},
  {searchString: "John Connally", explanationText: "<img src=https://i.imgur.com/GEGo0ry.png> Not a true believer in whatever Kennedy is spewing."},
  {searchString: "Family Assistance Program", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Kennedy's number one goal. Bloat the roles and sink the budget."},
  {searchString: "Family Assistance Act", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Kennedy's number one goal. Bloat the roles and sink the budget."},
  {searchString: "FAP", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Kennedy's number one goal. Bloat the roles and sink the budget."},
  {searchString: "Eugene McCarthy", explanationText: "<img src=https://i.imgur.com/8TAKLwM.png> A useful idiot."},
  {searchString: "Pompidou", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "Georges Pompidou", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "The French", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "Sơn Mỹ", explanationText: "<img src=https://i.imgur.com/ye3NPGq.png> Unsure."},
  {searchString: "Jack Kennedy", explanationText: "<img src=https://i.imgur.com/diwfCJ0.png> 35th President of The United States."},
  {searchString: "William Roth", explanationText: "<img src=https://i.imgur.com/YmvKpBf.png> On the frontlines of the bussing battle."},
  {searchString: "Swann v. Charlotte", explanationText: "<img src=https://i.imgur.com/BmP8O5J.png> The crowning achievement of the activist judiciary."},
  {searchString: "Russell Long", explanationText: "<img src=https://i.imgur.com/lOrBqIh.png> A harmless drunk."},
  {searchString: "Robert Byrd", explanationText: "<img src=https://i.imgur.com/Hi7ZIKq.png> A man of some sense."},
  {searchString: "Byrd", explanationText: "<img src=https://i.imgur.com/Hi7ZIKq.png> A man of some sense."},
  {searchString: "Soviet Union", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> Playing Kennedy."},
  {searchString: "Soviets", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> Playing Kennedy."},
  {searchString: "Leonid Brezhnev", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> Playing Kennedy."},
  {searchString: "Brezhnev", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> Playing Kennedy."},
  {searchString: "Mao Zedong", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Playing Kennedy."},
  {searchString: "Mao", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Playing Kennedy."},
  {searchString: "Red China", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Playing Kennedy."},
  {searchString: "Beijing", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Playing Kennedy."},
  {searchString: "ERA", explanationText: "<img src=https://i.imgur.com/VgjROzW.png> Destabilizing to the family unit."},
  {searchString: "Equal Rights Amendment", explanationText: "<img src=https://i.imgur.com/VgjROzW.png> Destabilizing to the family unit."},
  {searchString: "Chiang", explanationText: "<img src=https://i.imgur.com/LycZjBX.png> Waiting to be unleashed."},
  {searchString: "Chiang Kai-shek", explanationText: "<img src=https://i.imgur.com/LycZjBX.png> Waiting to be unleashed."},
  {searchString: "Satō", explanationText: "<img src=https://i.imgur.com/IXSutAe.png> A tolerable dynast."},
  {searchString: "under Hoover", explanationText: "<img src=https://i.imgur.com/YAYMJ1j.png> Ahead of his time."},
  {searchString: "Herbert Hoover", explanationText: "<img src=https://i.imgur.com/YAYMJ1j.png> Ahead of his time."},
  {searchString: "Ike", explanationText: "<img src=https://i.imgur.com/TrFlQvh.png> Half-blood."},
  {searchString: "Eisenhower", explanationText: "<img src=https://i.imgur.com/TrFlQvh.png> Half-blood."},
  {searchString: "John Singlaub", explanationText: "<img src=https://i.imgur.com/Igy1Gse.png> A brave man, a thorough patriot, and a keen observer."},
]

DEMtooltipList = [
  {searchString: "Bedford-Stuyvesant", explanationText: "<img src=https://i.imgur.com/Zj7xBJ1.png> Setting of the community restoration project that guides the Administation's domestic policy."},
  {searchString: "Bretton-Woods", explanationText: "<img src=https://i.imgur.com/ENUAiUM.png> Rules for american based global monetary exchange."},
  {searchString: "Phil Burton", explanationText: "<img src=https://i.imgur.com/Aimf9RL.png> A ruthless son of a bitch."},
  {searchString: "Robert Byrd", explanationText: "<img src=https://i.imgur.com/Hi7ZIKq.png> The devil in the modern world."},
  {searchString: "Byrd", explanationText: "<img src=https://i.imgur.com/Hi7ZIKq.png> The devil in the modern world."},
  {searchString: "Johnny Carson", explanationText: "<img src=https://i.imgur.com/pTgcPxL.png> Host of The Tonight Show."},
  {searchString: "Cesar Chavez", explanationText: "<img src=https://i.imgur.com/s4QCua9.png> President of the United Farm Workers."},
  {searchString: "Connally", explanationText: "<img src=https://i.imgur.com/GEGo0ry.png> Head of the Texan Mafia that remain in your cabinet."},
  {searchString: "John Connally", explanationText: "<img src=https://i.imgur.com/GEGo0ry.png> Head of the Texan Mafia that remain in your cabinet."},
  {searchString: "LBJ-loving sycophants", explanationText: "<img src=https://i.imgur.com/QayTQnh.png> Vermin."},
  {searchString: "eight or so snakes", explanationText: "<img src=https://i.imgur.com/QayTQnh.png> Vermin."},
  {searchString: "dixie", explanationText: "<img src=https://i.imgur.com/QayTQnh.png> Vermin."},
  {searchString: "Family Assistance Program", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Top priority of your legislative agenda. Consolidation and streamlining of welfare."},
  {searchString: "FAP", explanationText: "<img src=https://i.imgur.com/lucdxj3.png> Top priority of your legislative agenda. Consolidation and streamlining of welfare."},
  {searchString: "Hatfield", explanationText: "<img src=https://i.imgur.com/UZQLSjH.png> Senator from Oregon playing both sides."},
  {searchString: "McGovern", explanationText: "<img src=https://i.imgur.com/uzUmKoY.png> Senator from South Dakota loyal to no sides."},
  {searchString: "Tom Hayden", explanationText: "<img src=https://i.imgur.com/kAsneV3.png> A new politics brat looking to grow up."},
  {searchString: "FBI boys", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Pees sitting down."},
  {searchString: "Hoover", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Pees sitting down."},
  {searchString: "J. Edgar Hoover", explanationText: "<img src=https://i.imgur.com/mudHOpP.png> Pees sitting down."},
  {searchString: "Humphrey", explanationText: "<img src=https://i.imgur.com/hffjx7L.png> Back in action, taking his loss well."},
  {searchString: "Hubert Humphrey", explanationText: "<img src=https://i.imgur.com/hffjx7L.png> Back in action, taking his loss well."},
  {searchString: "Jack Kemp", explanationText: "<img src=https://i.imgur.com/4pcmnpE.png> Pitches a log cabin when he sees Reagan."},
  {searchString: "Jack", explanationText: "<img src=https://i.imgur.com/diwfCJ0.png> 35th President of The United States."},
  {searchString: "John—", explanationText: "<img src=https://i.imgur.com/diwfCJ0.png> 35th President of The United States."},
  {searchString: "Lyndon Johnson", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "Lyndon", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "Johnson", explanationText: "<img src=https://i.imgur.com/qKllcyd.png> Quiet nowadays."},
  {searchString: "John Lennon and Yoko Ono", explanationText: "<img src=https://i.imgur.com/B4NYfV1.png> Two virgins."},
  {searchString: "Russell Long", explanationText: "<img src=https://i.imgur.com/lOrBqIh.png> A harmless drunk."},
  {searchString: "Sơn Mỹ", explanationText: "<img src=https://i.imgur.com/ye3NPGq.png> Great tragedy."},
  {searchString: "Maxwell Taylor", explanationText: "<img src=https://i.imgur.com/MY897ta.png> Director of the CIA."},
  {searchString: "Taylor", explanationText: "<img src=https://i.imgur.com/MY897ta.png> Director of the CIA."},
  {searchString: "General Taylor", explanationText: "<img src=https://i.imgur.com/MY897ta.png> Director of the CIA."},
  {searchString: "Eugene McCarthy", explanationText: "<img src=https://i.imgur.com/8TAKLwM.png> Doesn't get politics."},
  {searchString: "Robert McNamara", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Jack's choice, righting wrongs."},
  {searchString: "McNamara", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Jack's choice, righting wrongs."},
  {searchString: "Mac", explanationText: "<img src=https://i.imgur.com/ZGPJ2FR.png> Jack's choice, righting wrongs."},
  {searchString: "George Meany", explanationText: "<img src=https://i.imgur.com/s5qzFAn.png> President of the AFL-CIO."},
  {searchString: "Meany", explanationText: "<img src=https://i.imgur.com/s5qzFAn.png> President of the AFL-CIO."},
  {searchString: "Walter Reuther", explanationText: "<img src=https://i.imgur.com/3j3RMfG.png> President of the UAW."},
  {searchString: "Reuther", explanationText: "<img src=https://i.imgur.com/3j3RMfG.png> President of the UAW."},
  {searchString: "Pat", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Well meaning, surely."},
  {searchString: "Daniel P. Moynihan", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Well meaning, surely."},
  {searchString: "Moynihan", explanationText: "<img src=https://i.imgur.com/lyLfHPl.png> Secretary of Health, Education, and Welfare. Well meaning, surely."},
  {searchString: "It is not a fair world.", explanationText: "<img src=https://i.imgur.com/LNIqdDi.png>"},
  {searchString: "Pompidou", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "Georges Pompidou", explanationText: "<img src=https://i.imgur.com/IMtnv7f.png> Frog."},
  {searchString: "Satō", explanationText: "<img src=https://i.imgur.com/IXSutAe.png> Dynsast of his own."},
  {searchString: "Roy Wilkins", explanationText: "<img src=https://i.imgur.com/3Xbg6Lz.png> Secretary of the NAACP"},
  {searchString: "Shriver", explanationText: "<img src=https://i.imgur.com/la7nTlI.png> Not a Kennedy. Here to help."},
  {searchString: "Sargent Shriver", explanationText: "<img src=https://i.imgur.com/la7nTlI.png> Not a Kennedy. Here to help."},
  {searchString: "Ted", explanationText: "<img src=https://i.imgur.com/8cSvJ8w.png> Taking Jack's spot."},
  {searchString: "Thiệu", explanationText: "<img src=https://i.imgur.com/Bao2OHo.png> Deposed in another power struggle."},
  {searchString: "Nguyễn Văn Thiệu", explanationText: "<img src=https://i.imgur.com/Bao2OHo.png> Deposed in another power struggle."},
  {searchString: "Clyde Tolson", explanationText: "<img src=https://i.imgur.com/pGJVinH.png> Lawfully wedded."},
  {searchString: "Tolson", explanationText: "<img src=https://i.imgur.com/pGJVinH.png> Lawfully wedded."},
  {searchString: "Unruh", explanationText: "<img src=https://i.imgur.com/tRM8ctF.png> Bagman in the Treasury and in California."},
  {searchString: "Wallace", explanationText: "<img src=https://i.imgur.com/1vblYnp.png> Tyrant."},
  {searchString: "George Wallace", explanationText: "<img src=https://i.imgur.com/1vblYnp.png> Tyrant."},
  {searchString: "Saigon", explanationText: "<img src=https://i.imgur.com/zZ4jae2.png> Dead weight."},
  {searchString: "South Vietnam", explanationText: "<img src=https://i.imgur.com/zZ4jae2.png> Dead weight."},
  {searchString: "Kỳ", explanationText: "<img src=https://i.imgur.com/jMnwPCu.png> Dictator of the month."},
  {searchString: "Kỳ,", explanationText: "<img src=https://i.imgur.com/jMnwPCu.png> Dictator of the month."},
  {searchString: "flimsy new government", explanationText: "<img src=https://i.imgur.com/jMnwPCu.png> Dictator of the month."},
  {searchString: "Schlesinger", explanationText: "<img src=https://i.imgur.com/xaDqgt1.png> Dictionary definition of <i>Kennedycrat</i>."},
  {searchString: "Soviet Union", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> An uneasy partner."},
  {searchString: "Soviets", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> An uneasy partner."},
  {searchString: "Leonid Brezhnev", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> An uneasy partner."},
  {searchString: "Brezhnev", explanationText: "<img src=https://i.imgur.com/rdweVk3.png> An uneasy partner."},
  {searchString: "Mao Zedong", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Worth something."},
  {searchString: "Mao", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Worth something."},
  {searchString: "Red China", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Worth something."},
  {searchString: "Beijing", explanationText: "<img src=https://i.imgur.com/a4tqIT2.png> Worth something."},
  {searchString: "Edmund Muskie", explanationText: "<img src=https://i.imgur.com/F85DJ5l.png> Missed out."},
  {searchString: "Jane Fonda", explanationText: "<img src=https://i.imgur.com/ybtVaXJ.png> Better than that Hayden."},
]

// The county map feature from 2000TML
let CURRENT_YEAR = "1972";
let HISTORICAL_YEAR = "1968";

// precinct assets
const PMTILES_URLS = {
  "2008": "https://files.catbox.moe/p5rcjl.gz",
  "2012": "https://files.catbox.moe/it9ru8.gz",
  "2016": "https://files.catbox.moe/rdm8eg.gz",
  "2020": "https://files.catbox.moe/b59w5d.gz",
  "2024": "https://files.catbox.moe/hr6fc6.gz"
};

// congressional district assets
const CD_GEOJSON_BASE = "https://strawberrymaster.github.io/scripts/geojson";
const CD_VOTES_BASE = "https://strawberrymaster.github.io/scripts/cd_votes_data";

const STATE_PO_TO_FIPS = {
  "AL": "01", "AK": "02", "AZ": "04", "AR": "05", "CA": "06", "CO": "08", "CT": "09",
  "DE": "10", "DC": "11", "FL": "12", "GA": "13", "HI": "15", "ID": "16", "IL": "17",
  "IN": "18", "IA": "19", "KS": "20", "KY": "21", "LA": "22", "ME": "23", "MD": "24",
  "MA": "25", "MI": "26", "MN": "27", "MS": "28", "MO": "29", "MT": "30", "NE": "31",
  "NV": "32", "NH": "33", "NJ": "34", "NM": "35", "NY": "36", "NC": "37", "ND": "38",
  "OH": "39", "OK": "40", "OR": "41", "PA": "42", "RI": "44", "SC": "45", "SD": "46",
  "TN": "47", "TX": "48", "UT": "49", "VT": "50", "VA": "51", "WA": "53", "WV": "54",
  "WI": "55", "WY": "56"
};

const STATE_FIPS_TO_PO = {};
for (const po in STATE_PO_TO_FIPS) {
  STATE_FIPS_TO_PO[STATE_PO_TO_FIPS[po]] = po;
}

// deterministic PRNG (mulberry32)
function createRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), 1 | t);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// FNV-1a style string hash, used to derive a numeric seed from election identity
function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

// build a seeded random stream keyed on the election itself, so two different
// elections get different spatial patterns but the same one is always stable
function createElectionRng(electionId, year, candIds) {
  const key = `${electionId}|${year}|${[...candIds].sort().join(",")}`;
  return createRng(hashString(key));
}

// standard normal deviate (Box-Muller) from a supplied uniform generator
function randn(rand) {
  let u = 0, v = 0, s = 0;
  do {
    u = rand() * 2 - 1;
    v = rand() * 2 - 1;
    s = u * u + v * v;
  } while (s >= 1 || s === 0);
  return u * Math.sqrt(-2 * Math.log(s) / s);
}

// heavy tailed deviate
function randnHeavy(rand) {
  return randn(rand) / Math.sqrt(rand() * 0.18 + 0.82);
}

// clamp helper
function clampVal(x, lo, hi) {
  return x < lo ? lo : (x > hi ? hi : x);
}

// logit / inverse logit
function logit(p) {
  const q = clampVal(p, 1e-6, 1 - 1e-6);
  return Math.log(q / (1 - q));
}

function invLogit(x) {
  if (x > 0) {
    const e = Math.exp(-x);
    return 1 / (1 + e);
  }
  const e = Math.exp(x);
  return e / (1 + e);
}

// Census divisions
const CENSUS_DIVISIONS = {
  "New England": ["CT", "ME", "MA", "NH", "RI", "VT"],
  "Mid-Atlantic": ["NY", "NJ", "PA"],
  "East North Central": ["IN", "IL", "MI", "OH", "WI"],
  "West North Central": ["IA", "KS", "MN", "MO", "NE", "ND", "SD"],
  "South Atlantic": ["DE", "DC", "FL", "GA", "MD", "NC", "SC", "VA", "WV"],
  "East South Central": ["AL", "KY", "MS", "TN"],
  "West South Central": ["AR", "LA", "OK", "TX"],
  "Mountain": ["AZ", "CO", "ID", "MT", "NV", "NM", "UT", "WY"],
  "Pacific": ["AK", "CA", "HI", "OR", "WA"]
};

const STATE_PO_TO_DIVISION = {};
for (const div in CENSUS_DIVISIONS) {
  CENSUS_DIVISIONS[div].forEach(po => { STATE_PO_TO_DIVISION[po] = div; });
}

function getDivision(statePo) {
  return STATE_PO_TO_DIVISION[statePo] || "Other";
}

// build a county adjacency list keyed by FIPS with bounded nearest neighbor search
const _spatialAdjacencyCache = new Map();

function buildCountyAdjacency(geoFips, neighborData, centroidByFips, fipsList, k = 6) {
  const cacheKey = `${fipsList.length}_${k}_${fipsList[0] || ''}_${fipsList[fipsList.length - 1] || ''}`;
  if (_spatialAdjacencyCache.has(cacheKey)) {
    return _spatialAdjacencyCache.get(cacheKey);
  }

  const indexByFips = {};
  fipsList.forEach((f, i) => { indexByFips[f] = i; });

  const adjacency = fipsList.map(() => new Set());

  // topological (shared-border) neighbours
  fipsList.forEach((fips, i) => {
    const gi = indexByFips[fips];
    const neigh = neighborData[gi] || [];
    neigh.forEach(nIdx => {
      const nFips = geoFips[nIdx];
      if (nFips !== undefined && nFips !== fips && indexByFips[nFips] !== undefined) {
        adjacency[i].add(indexByFips[nFips]);
      }
    });
  });

  // kNN by centroid distance - guarantees connectivity and fills in the
  // near neighbours that topology misses (islands, split counties, bays)
  const withCentroids = [];
  fipsList.forEach((fips, i) => {
    const c = centroidByFips[fips];
    if (c) withCentroids.push({ i, c });
  });

  withCentroids.forEach(({ i, c }) => {
    const best = [];
    for (let idx = 0; idx < withCentroids.length; idx++) {
      const j = withCentroids[idx].i;
      if (i === j) continue;
      const cj = withCentroids[idx].c;
      const dx = c[0] - cj[0], dy = c[1] - cj[1];
      const d = dx * dx + dy * dy;
      if (best.length < k) {
        best.push([j, d]);
        best.sort((a, b) => a[1] - b[1]);
      } else if (d < best[k - 1][1]) {
        best[k - 1] = [j, d];
        best.sort((a, b) => a[1] - b[1]);
      }
    }
    for (let t = 0; t < best.length; t++) {
      adjacency[i].add(best[t][0]);
    }
  });

  // symmetrise: an edge is an edge in both directions
  for (let i = 0; i < adjacency.length; i++) {
    adjacency[i].forEach(j => adjacency[j].add(i));
  }

  // expose the graph keyed by FIPS with FIPS-valued neighbour lists
  const byFips = {};
  fipsList.forEach((fips, i) => {
    byFips[fips] = Array.from(adjacency[i]).map(j => fipsList[j]);
  });
  _spatialAdjacencyCache.set(cacheKey, byFips);
  return byFips;
}

// spatial diffusion
function diffuseNoise(values, adjacency, iterations = 3, alpha = 0.62) {
  let cur = values.slice();
  const next = new Array(cur.length);
  for (let it = 0; it < iterations; it++) {
    for (let i = 0; i < cur.length; i++) {
      const neigh = adjacency[i];
      if (!neigh || neigh.length === 0) { next[i] = cur[i]; continue; }
      let acc = 0;
      for (let t = 0; t < neigh.length; t++) acc += cur[neigh[t]];
      const mean = acc / neigh.length;
      next[i] = (1 - alpha) * cur[i] + alpha * mean;
    }
    for (let i = 0; i < cur.length; i++) cur[i] = next[i];
  }
  const mean = cur.reduce((a, b) => a + b, 0) / (cur.length || 1);
  return cur.map(v => v - mean);
}

// Moran eigenvector (leading spatial eigenvector)
function leadingSpatialEigenvector(adjacency, count) {
  if (count < 3) return new Array(count).fill(0);

  const W = [];
  for (let i = 0; i < count; i++) {
    const neigh = adjacency[i];
    const row = new Array(count).fill(0);
    if (neigh && neigh.length) {
      const share = 1 / neigh.length;
      for (let t = 0; t < neigh.length; t++) row[neigh[t]] += share;
    }
    W.push(row);
  }

  let v = new Array(count).fill(0);
  for (let i = 0; i < count; i++) {
    v[i] = Math.sin((i + 1) * 12.9898) * 43758.5453;
  }

  const y = new Array(count).fill(0);
  let lambda = 0;

  for (let iter = 0; iter < 220; iter++) {
    for (let i = 0; i < count; i++) {
      let acc = 0;
      const row = W[i];
      for (let j = 0; j < count; j++) acc += row[j] * v[j];
      y[i] = acc;
    }
    let mean = 0;
    for (let i = 0; i < count; i++) mean += y[i];
    mean /= count;
    for (let i = 0; i < count; i++) y[i] -= mean;

    let norm = 0;
    for (let i = 0; i < count; i++) norm += y[i] * y[i];
    norm = Math.sqrt(norm);
    if (norm < 1e-12) return new Array(count).fill(0);

    for (let i = 0; i < count; i++) v[i] = y[i] / norm;

    if (iter > 0 && Math.abs(norm - lambda) < 1e-10) break;
    lambda = norm;
  }

  const score = v.reduce((acc, val, i) => acc + val * (adjacency[i] ? adjacency[i].length : 0), 0);
  if (score < 0) v = v.map(x => -x);

  return v;
}

function standardise(arr) {
  const n = arr.length;
  if (!n) return [];
  let mean = 0;
  for (let i = 0; i < n; i++) mean += arr[i];
  mean /= n;
  let varsum = 0;
  for (let i = 0; i < n; i++) varsum += (arr[i] - mean) * (arr[i] - mean);
  const sd = Math.sqrt(varsum / n);
  if (sd < 1e-12) return new Array(n).fill(0);
  return arr.map(x => (x - mean) / sd);
}

if (typeof globalThis !== "undefined" && globalThis.__TCT_SWING_TEST__) {
  globalThis.TCT_ADJ = {
    createRng, hashString, createElectionRng, randn, randnHeavy,
    clampVal, logit, invLogit, getDivision, STATE_PO_TO_DIVISION,
    buildCountyAdjacency, diffuseNoise, leadingSpatialEigenvector, standardise
  };
}

function getPmTilesUrl(year) {
  return PMTILES_URLS[year] || "https://files.catbox.moe/p5rcjl.gz";
}

function getCdGeojsonUrl(vintage) {
  return `${CD_GEOJSON_BASE}/cd_${vintage}_albers.geojson`;
}

function getCdVotesUrl(year, vintage) {
  return `${CD_VOTES_BASE}/cd_votes_${year}_${vintage}.json`;
}

// helper to normalize and match CD codes (e.g., "IL-01" matches "IL-1" or "IL01")
function normalizeCdCode(cd) {
  if (!cd) return "";
  const str = String(cd).toUpperCase().trim().replace(/[-\s]/g, '');
  const m = str.match(/^([A-Z]{2})(AL|0*(\d+))$/);
  if (m) {
    const state = m[1];
    const num = m[2] === "AL" ? "AL" : String(parseInt(m[3], 10)).padStart(2, '0');
    return `${state}-${num}`;
  }
  return str;
}

function matchCdCodes(cd1, cd2) {
  if (!cd1 || !cd2) return false;
  return normalizeCdCode(cd1) === normalizeCdCode(cd2);
}

function getFeatureCdCode(f) {
  if (!f || !f.properties) return null;
  const p = f.properties;

  // check direct standard properties
  if (p.name && /^[A-Z]{2}-(AL|\d{1,2})$/i.test(p.name)) return normalizeCdCode(p.name);
  if (p.cd_code) return normalizeCdCode(p.cd_code);
  if (p.CD_CODE) return normalizeCdCode(p.CD_CODE);
  if (p.cd && /^[A-Z]{2}-(AL|\d{1,2})$/i.test(p.cd)) return normalizeCdCode(p.cd);

  const stateVal = p.state || p.STATE || p.state_po || p.STATE_PO;
  const cdVal = p.cd !== undefined ? p.cd : p.CD;
  if (stateVal && cdVal !== undefined) {
    const stPo = String(stateVal).toUpperCase();
    if (STATE_PO_TO_FIPS[stPo]) {
      const cdStr = String(cdVal).toUpperCase() === "AL" ? "AL" : String(parseInt(cdVal, 10)).padStart(2, '0');
      return `${stPo}-${cdStr}`;
    }
  }

  // parse and normalize from GEOID (e.g. "0101" or "01001" or "3622")
  if (p.GEOID) {
    const geoid = String(p.GEOID);
    if (geoid.length >= 4) {
      const stFips = geoid.slice(0, 2);
      const cdNum = geoid.slice(2);
      const stPo = STATE_FIPS_TO_PO[stFips];
      if (stPo) {
        const numVal = parseInt(cdNum, 10);
        const cdStr = (isNaN(numVal) || numVal === 0) ? "AL" : String(numVal).padStart(2, '0');
        return `${stPo}-${cdStr}`;
      }
    }
  }

  // parse and normalize from STATEFP + CD field combo
  if (p.STATEFP) {
    const stPo = STATE_FIPS_TO_PO[p.STATEFP];
    let cdNum = p.CDFP || p.CD || p.CD118FP || p.CD119FP || p.CD117FP || p.CD116FP || p.CD115FP;
    if (stPo && cdNum !== undefined) {
      const numVal = parseInt(cdNum, 10);
      const cdStr = (isNaN(numVal) || numVal === 0) ? "AL" : String(numVal).padStart(2, '0');
      return `${stPo}-${cdStr}`;
    }
  }

  return null;
}

// helper to approximate geographic center of unprojected geometries
function getGeographicCentroid(geometry) {
  let sumX = 0, sumY = 0, count = 0;
  function processRings(rings) {
    rings.forEach(ring => {
      ring.forEach(pt => {
        if (Array.isArray(pt) && isFinite(pt[0]) && isFinite(pt[1])) {
          sumX += pt[0];
          sumY += pt[1];
          count++;
        }
      });
    });
  }
  if (geometry.type === "Polygon") {
    processRings(geometry.coordinates);
  } else if (geometry.type === "MultiPolygon") {
    geometry.coordinates.forEach(poly => processRings(poly));
  }
  return count > 0 ? [sumX / count, sumY / count] : null;
}

// this is to project WGS84 geographic coordinates onto the flat MapLibre screen canvas
function projectGeoJsonToScreen(geojson) {
  const proj = d3.geoAlbersUsa().scale(1300).translate([487.5, 305]);

  function projectPt(pt) {
    if (!Array.isArray(pt) || pt.length < 2) return pt;
    const projected = proj(pt);
    if (projected && isFinite(projected[0]) && isFinite(projected[1])) {
      // flip the vertical y-axis to align D3's top-down space with MapLibre's bottom-up space
      return [projected[0] / 100, (610 - projected[1]) / 100];
    }
    return [0, 0];
  }

  function projectCoords(coords, depth) {
    if (depth === 0) {
      return projectPt(coords);
    }
    return coords.map(c => projectCoords(c, depth - 1));
  }

  geojson.features.forEach(f => {
    if (!f.geometry || !f.geometry.coordinates) return;
    const type = f.geometry.type;
    if (type === "Polygon") {
      f.geometry.coordinates = projectCoords(f.geometry.coordinates, 2);
    } else if (type === "MultiPolygon") {
      f.geometry.coordinates = projectCoords(f.geometry.coordinates, 3);
    }
  });
}

function normalizeGeoid(geoid) {
  let s = String(geoid || "").trim();
  if (s.length === 11 && /^\d+$/.test(s)) return "0" + s;
  if (s.length < 12 && /^\d+$/.test(s)) return s.padStart(12, "0");
  return s;
}

// approximate district weights from county shapes and district GeoJSON
function generateDistrictVotesTable(geojson, usCounties, fipsResults, proxyVotesTable, refGeojson, refVotesTable) {
  if (!geojson || !geojson.features) return {};

  // index for proxy votes
  const proxyLookup = new Map();
  if (proxyVotesTable) {
    const normalizeFips = f => String(f).replace(/\D/g, '').padStart(5, '0');
    const normalizeCd = cd => String(cd).toUpperCase().replace(/[-\s]/g, '');

    for (const k1 in proxyVotesTable) {
      const val = proxyVotesTable[k1];
      const isK1Fips = /^\d+$/.test(k1) || /^(US)?\d{4,5}$/i.test(k1);

      if (isK1Fips) {
        const fips = normalizeFips(k1);
        if (typeof val === 'object' && val !== null) {
          for (const cd in val) {
            proxyLookup.set(`${fips}_${normalizeCd(cd)}`, parseProxyVotes(val[cd]));
          }
        }
      } else {
        const cd = normalizeCd(k1);
        if (typeof val === 'object' && val !== null) {
          for (const fips in val) {
            proxyLookup.set(`${normalizeFips(fips)}_${cd}`, parseProxyVotes(val[fips]));
          }
        }
      }
    }
  }

  const table = {};

  // helper to calculate geometry 2D bounding boxes
  function getGeomBbox(geom) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    function processRings(rings) {
      rings.forEach(ring => {
        ring.forEach(pt => {
          if (Array.isArray(pt) && isFinite(pt[0]) && isFinite(pt[1])) {
            if (pt[0] < minX) minX = pt[0];
            if (pt[0] > maxX) maxX = pt[0];
            if (pt[1] < minY) minY = pt[1];
            if (pt[1] > maxY) maxY = pt[1];
          }
        });
      });
    }
    if (geom.type === "Polygon") {
      processRings(geom.coordinates);
    } else if (geom.type === "MultiPolygon") {
      geom.coordinates.forEach(poly => processRings(poly));
    }
    return [minX, minY, maxX, maxY];
  }

  function inBbox(pt, bbox) {
    return pt[0] >= bbox[0] && pt[0] <= bbox[2] && pt[1] >= bbox[1] && pt[1] <= bbox[3];
  }

  function getPieceWeight(val) {
    if (typeof val === 'number') return isFinite(val) ? val : 0;
    if (val && typeof val === 'object') {
      const w = (Number(val.dem) || 0) + (Number(val.rep) || 0) + (Number(val.other) || 0);
      return isFinite(w) ? w : 0;
    }
    return 0;
  }

  // helper to parse proxy votes
  function parseProxyVotes(obj) {
    if (!obj) return null;
    if (Array.isArray(obj)) {
      const dem = Number(obj[0] || 0);
      const rep = Number(obj[1] || 0);
      const total = Number(obj[2] || 0);
      const other = Math.max(0, total - dem - rep);
      return { dem, rep, other };
    }
    if (typeof obj === 'object') {
      const dem = Number(obj.dem || obj.d || obj.votes_dem || obj.dem_votes || obj.votes_d || 0);
      const rep = Number(obj.rep || obj.r || obj.votes_rep || obj.rep_votes || obj.votes_r || 0);
      const other = Number(obj.other || obj.oth || obj.o || obj.votes_other || obj.other_votes || obj.votes_o || obj.votes_oth || 0);
      return { dem, rep, other };
    }
    return null;
  }

  // group CD features by State PO, normalize IDs, and precompute bounding boxes
  const cdsByState = {};
  geojson.features.forEach(f => {
    const cdCode = getFeatureCdCode(f);
    if (!cdCode) return;
    f.properties.cd_code = cdCode;

    if (f.geometry) {
      f.bbox = getGeomBbox(f.geometry);
    }

    const statePo = cdCode.includes('-') ? cdCode.split('-')[0].toUpperCase() : cdCode.slice(0, 2).toUpperCase();
    if (!cdsByState[statePo]) cdsByState[statePo] = [];
    cdsByState[statePo].push(f);
    table[cdCode] = {};
  });

  // pre-process reference district features
  const refCdsByState = {};
  const refCdLookup = {};
  let refIsGeographic = false;

  if (refGeojson && refGeojson.features) {
    refGeojson.features.forEach(f => {
      const cdCode = getFeatureCdCode(f);
      if (!cdCode) return;
      f.properties.cd_code = cdCode;
      refCdLookup[cdCode] = f;

      if (f.geometry) {
        f.bbox = getGeomBbox(f.geometry);
      }

      const statePo = cdCode.includes('-') ? cdCode.split('-')[0].toUpperCase() : cdCode.slice(0, 2).toUpperCase();
      if (!refCdsByState[statePo]) refCdsByState[statePo] = [];
      refCdsByState[statePo].push(f);
    });

    // detect reference coordinate system
    const refFirstGeom = refGeojson.features[0]?.geometry;
    let refFirstPt = null;
    if (refFirstGeom && refFirstGeom.coordinates) {
      if (refFirstGeom.type === "Polygon") refFirstPt = refFirstGeom.coordinates[0][0];
      else if (refFirstGeom.type === "MultiPolygon") refFirstPt = refFirstGeom.coordinates[0][0][0];
    }

    if (refFirstPt && Array.isArray(refFirstPt) && isFinite(refFirstPt[0]) && refFirstPt[0] < 0 && refFirstPt[0] >= -180) {
      refIsGeographic = true;
    }

    // compute reference CD centroids in their native coordinate system
    refGeojson.features.forEach(f => {
      if (!f.centroid && f.geometry) {
        try {
          f.centroid = getGeographicCentroid(f.geometry);
        } catch (err) {
          f.centroid = null;
        }
      }
    });
  }

  const albersProj = d3.geoAlbersUsa().scale(1300).translate([487.5, 305]);

  // parse reference votes table into a lookup: refCdCode → fips → {dem, rep, other}
  const refPartisanLookup = {};
  if (refVotesTable && typeof refVotesTable === 'object') {
    for (const k1 in refVotesTable) {
      const innerObj = refVotesTable[k1];
      if (!innerObj || typeof innerObj !== 'object') continue;

      const isK1Fips = /^\d+$/.test(k1) || /^(US)?\d{4,5}$/i.test(k1);

      if (isK1Fips) {
        const cleanFips = String(k1).replace(/\D/g, '').padStart(5, '0');
        for (const cdCode in innerObj) {
          const cleanCd = String(cdCode).toUpperCase().replace(/[-\s]/g, '');
          const pv = parseProxyVotes(innerObj[cdCode]);
          if (pv) {
            if (!refPartisanLookup[cleanCd]) refPartisanLookup[cleanCd] = {};
            refPartisanLookup[cleanCd][cleanFips] = pv;
          }
        }
      } else {
        const cleanCd = String(k1).toUpperCase().replace(/[-\s]/g, '');
        if (!refPartisanLookup[cleanCd]) refPartisanLookup[cleanCd] = {};
        for (const fips in innerObj) {
          const cleanFips = String(fips).replace(/\D/g, '').padStart(5, '0');
          const pv = parseProxyVotes(innerObj[fips]);
          if (pv) {
            refPartisanLookup[cleanCd][cleanFips] = pv;
          }
        }
      }
    }
  }

  const countyPartisanBaseline = {};
  for (const cleanCd in refPartisanLookup) {
    for (const fips in refPartisanLookup[cleanCd]) {
      const pv = refPartisanLookup[cleanCd][fips];
      if (!pv) continue;
      if (!countyPartisanBaseline[fips]) countyPartisanBaseline[fips] = { dem: 0, rep: 0, other: 0 };
      countyPartisanBaseline[fips].dem += pv.dem;
      countyPartisanBaseline[fips].rep += pv.rep;
      countyPartisanBaseline[fips].other += pv.other;
    }
  }

  function getCountyBaselineSplit(fips) {
    const cleanFips = String(fips).replace(/\D/g, '').padStart(5, '0');
    const agg = countyPartisanBaseline[cleanFips];
    if (!agg) return null;
    const total = agg.dem + agg.rep + agg.other;
    if (!(total > 0)) return null;
    return { dem: agg.dem / total, rep: agg.rep / total, other: agg.other / total };
  }

  const countiesByState = {};
  usCounties.forEach(c => {
    const fips = String(c.id || c.fips || "").padStart(5, '0');
    const res = fipsResults[fips];
    const statePo = res ? res.state_po : (STATE_FIPS_TO_PO[fips.slice(0, 2)] || "");
    if (!statePo) return;

    if (!countiesByState[statePo]) countiesByState[statePo] = [];
    countiesByState[statePo].push(c);
  });

  // helpers for spatial point-in-polygon
  function pointInPoly(pt, ring) {
    let x = pt[0], y = pt[1], inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      let xi = ring[i][0], yi = ring[i][1];
      let xj = ring[j][0], yj = ring[j][1];
      let intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function pointInGeom(pt, geom) {
    if (!geom || !geom.coordinates) return false;
    if (geom.type === "Polygon") {
      if (!pointInPoly(pt, geom.coordinates[0])) return false;
      for (let i = 1; i < geom.coordinates.length; i++) {
        if (pointInPoly(pt, geom.coordinates[i])) return false;
      }
      return true;
    } else if (geom.type === "MultiPolygon") {
      for (let k = 0; k < geom.coordinates.length; k++) {
        let poly = geom.coordinates[k];
        if (pointInPoly(pt, poly[0])) {
          let inHole = false;
          for (let i = 1; i < poly.length; i++) {
            if (pointInPoly(pt, poly[i])) { inHole = true; break; }
          }
          if (!inHole) return true;
        }
      }
      return false;
    }
    return false;
  }

  // dynamic coordinate system classification
  const firstGeom = geojson.features[0]?.geometry;
  let coordinateSystem = "unknown"; // "scaled-screen", "raw-screen", "geographic", "projected-meters"
  let firstPt = null;

  if (firstGeom && firstGeom.coordinates) {
    if (firstGeom.type === "Polygon") {
      firstPt = firstGeom.coordinates[0][0];
    } else if (firstGeom.type === "MultiPolygon") {
      firstPt = firstGeom.coordinates[0][0][0];
    }
  }

  if (firstPt && Array.isArray(firstPt) && isFinite(firstPt[0])) {
    const x = firstPt[0];
    const y = firstPt[1];
    if (x >= 0 && x <= 12 && y >= 0 && y <= 8) {
      coordinateSystem = "scaled-screen";
    } else if (x > 12 && x <= 1000 && y >= 0 && y <= 650) {
      coordinateSystem = "raw-screen";
    } else if (x < 0 && x >= -180 && y >= 0 && y <= 90) {
      coordinateSystem = "geographic";
    } else {
      coordinateSystem = "projected-meters";
    }
  }

  const proj = coordinateSystem === "geographic" ? d3.geoAlbersUsa().scale(1300).translate([487.5, 305]) : null;
  const pathGenerator = proj ? d3.geoPath(proj) : d3.geoPath();

  // intersect counties and CDs
  for (const statePo in cdsByState) {
    const stateCds = cdsByState[statePo];
    const stateCounties = countiesByState[statePo] || [];

    if (stateCds.length === 0 || stateCounties.length === 0) continue;

    // single CD state (e.g. At-Large)
    if (stateCds.length === 1) {
      const cdCode = stateCds[0].properties.cd_code;
      stateCounties.forEach(c => {
        const fips = String(c.id || c.fips || "").padStart(5, '0');
        table[cdCode][fips] = 1.0;
      });
      continue;
    }

    // calculate CD centroids in screen coordinates
    stateCds.forEach(f => {
      if (!f.centroid) {
        try {
          const cent = pathGenerator.centroid(f);
          if (cent && isFinite(cent[0]) && isFinite(cent[1])) {
            if (coordinateSystem === "scaled-screen") {
              // convert back to [0, 975] screen coordinate space
              f.centroid = [cent[0] * 100, 610 - (cent[1] * 100)];
            } else {
              f.centroid = cent;
            }
          }
        } catch (err) {
          f.centroid = null;
        }

        // if projection fails, estimate centroid manually
        if (!f.centroid && f.geometry) {
          try {
            const geoCent = getGeographicCentroid(f.geometry);
            if (geoCent) {
              if (coordinateSystem === "geographic" && proj) {
                const cent = proj(geoCent);
                f.centroid = (cent && isFinite(cent[0]) && isFinite(cent[1])) ? cent : null;
              } else if (coordinateSystem === "scaled-screen") {
                f.centroid = [geoCent[0] * 100, 610 - (geoCent[1] * 100)];
              } else {
                f.centroid = geoCent;
              }
            }
          } catch (err) {
            f.centroid = null;
          }
        }
      }
    });

    const sharedPathGenerator = d3.geoPath(); // path generator for bounds & centroids

    // multi-CD state matching
    stateCounties.forEach(c => {
      const fips = String(c.id || c.fips || "").padStart(5, '0');
      let cent = c.centroid;
      if (!cent && c.geometry) {
        try {
          const pathCent = sharedPathGenerator.centroid(c);
          if (isFinite(pathCent[0]) && isFinite(pathCent[1])) cent = pathCent;
        } catch (err) { }
      }
      if (!cent) return;

      let bbox;
      try {
        bbox = sharedPathGenerator.bounds(c);
      } catch (err) {
        bbox = [[cent[0] - 2, cent[1] - 2], [cent[0] + 2, cent[1] + 2]];
      }

      const candidateCds = [];
      {
        const cb = [bbox[0][0], bbox[0][1], bbox[1][0], bbox[1][1]];
        const cc = coordinateSystem === "scaled-screen"
          ? [bbox[0][0] / 100, (610 - bbox[1][1]) / 100, bbox[1][0] / 100, (610 - bbox[0][1]) / 100]
          : cb;
        for (let i = 0; i < stateCds.length; i++) {
          const cdFeat = stateCds[i];
          if (!cdFeat.bbox) continue;
          const b = cdFeat.bbox;
          if (b[0] <= cc[2] && b[2] >= cc[0] && b[1] <= cc[3] && b[3] >= cc[1]) {
            candidateCds.push(cdFeat);
          }
        }
      }

      const TINY_GRID = 7;
      const MID_GRID = 13;
      const BIG_GRID = 21;

      const cdHits = {};
      const refCdHits = {};
      let totalHits = 0;

      candidateCds.forEach(cdFeat => {
        const cb = cdFeat.bbox;
        const w = cb[2] - cb[0];
        const h = cb[3] - cb[1];
        const span = Math.max(w, h);

        let gridSize;
        if (span <= 8) gridSize = TINY_GRID;
        else if (span <= 30) gridSize = MID_GRID;
        else gridSize = BIG_GRID;

        let wx0 = cb[0], wy0 = cb[1], wx1 = cb[2], wy1 = cb[3];
        const cc = coordinateSystem === "scaled-screen"
          ? [bbox[0][0] / 100, (610 - bbox[1][1]) / 100, bbox[1][0] / 100, (610 - bbox[0][1]) / 100]
          : [bbox[0][0], bbox[0][1], bbox[1][0], bbox[1][1]];
        wx0 = Math.max(wx0, cc[0]); wy0 = Math.max(wy0, cc[1]);
        wx1 = Math.min(wx1, cc[2]); wy1 = Math.min(wy1, cc[3]);
        if (!(wx1 > wx0) || !(wy1 > wy0)) return;

        const stepX = (wx1 - wx0) / (gridSize - 1);
        const stepY = (wy1 - wy0) / (gridSize - 1);

        let hits = 0;
        for (let gx = 0; gx < gridSize; gx++) {
          for (let gy = 0; gy < gridSize; gy++) {
            const cdPt = [wx0 + gx * stepX, wy0 + gy * stepY];
            if (!inBbox(cdPt, cb)) continue;
            if (!pointInGeom(cdPt, cdFeat.geometry)) continue;

            const countyPt = coordinateSystem === "scaled-screen"
              ? [cdPt[0] * 100, 610 - (cdPt[1] * 100)]
              : (coordinateSystem === "geographic" && proj ? proj(cdPt) : cdPt);
            if (!countyPt || !isFinite(countyPt[0]) || !isFinite(countyPt[1])) continue;
            if (!pointInGeom(countyPt, c.geometry)) continue;

            const hitCdCode = cdFeat.properties.cd_code;
            hits++;

            if (Object.keys(refCdsByState).length > 0) {
              const refCds = refCdsByState[statePo] || [];
              let refTestPt = null;
              if (refIsGeographic) {
                if (coordinateSystem === "geographic" && proj) {
                  refTestPt = cdPt;
                } else {
                  refTestPt = albersProj.invert(countyPt);
                }
              } else {
                refTestPt = cdPt;
              }

              if (refTestPt && isFinite(refTestPt[0]) && isFinite(refTestPt[1])) {
                for (let i = 0; i < refCds.length; i++) {
                  const refFeat = refCds[i];
                  if (refFeat.bbox && !inBbox(refTestPt, refFeat.bbox)) continue;
                  if (pointInGeom(refTestPt, refFeat.geometry)) {
                    const key = hitCdCode + "||" + refFeat.properties.cd_code;
                    refCdHits[key] = (refCdHits[key] || 0) + 1;
                    break;
                  }
                }
              }
            }
          }
        }

        if (hits > 0) {
          const hitCdCode = cdFeat.properties.cd_code;
          cdHits[hitCdCode] = (cdHits[hitCdCode] || 0) + hits;
          totalHits += hits;
        }
      });

      if (totalHits > 0) {
        // convert flat hit counts to partisan splits using reference data
        const hasRefData = Object.keys(refPartisanLookup).length > 0 && Object.keys(refCdHits).length > 0;

        if (hasRefData) {
          for (const cdCode in cdHits) {
            const refMatches = {};
            for (const key in refCdHits) {
              const parts = key.split("||");
              if (parts[0] === cdCode) {
                refMatches[parts[1]] = refCdHits[key];
              }
            }

            // try to build a partisan split from the reference data
            let totalRefDem = 0, totalRefRep = 0, totalRefOth = 0;
            let totalRefWeight = 0;
            let hasAnyRefMatch = false;

            for (const refCdCode in refMatches) {
              const refWeight = refMatches[refCdCode];
              const cleanRefCd = String(refCdCode).toUpperCase().replace(/[-\s]/g, '');
              const refPartisan = refPartisanLookup[cleanRefCd] ? refPartisanLookup[cleanRefCd][fips] : null;

              if (refPartisan) {
                totalRefDem += refPartisan.dem * refWeight;
                totalRefRep += refPartisan.rep * refWeight;
                totalRefOth += refPartisan.other * refWeight;
                totalRefWeight += refWeight;
                hasAnyRefMatch = true;
              }
            }

            if (hasAnyRefMatch && totalRefWeight > 0) {
              // normalize the partisan split
              const spatialWeight = cdHits[cdCode] / totalHits;
              const totalRefVotes = totalRefDem + totalRefRep + totalRefOth;

              if (totalRefVotes > 0) {
                table[cdCode][fips] = {
                  dem: (totalRefDem / totalRefVotes) * spatialWeight,
                  rep: (totalRefRep / totalRefVotes) * spatialWeight,
                  other: (totalRefOth / totalRefVotes) * spatialWeight,
                  _xw: true
                };
              } else {
                table[cdCode][fips] = spatialWeight;
              }
            } else {
              // try direct CD code match fallback
              const cleanCdCode = String(cdCode).toUpperCase().replace(/[-\s]/g, '');
              const directRef = refPartisanLookup[cleanCdCode] ? refPartisanLookup[cleanCdCode][fips] : null;
              if (directRef) {
                const spatialWeight = cdHits[cdCode] / totalHits;
                const totalRef = directRef.dem + directRef.rep + directRef.other;
                if (totalRef > 0) {
                  table[cdCode][fips] = {
                    dem: (directRef.dem / totalRef) * spatialWeight,
                    rep: (directRef.rep / totalRef) * spatialWeight,
                    other: (directRef.other / totalRef) * spatialWeight,
                    _xw: true
                  };
                } else {
                  table[cdCode][fips] = spatialWeight;
                }
              } else {
                table[cdCode][fips] = cdHits[cdCode] / totalHits;
              }
            }
          }
        } else {
          for (const cdCode in cdHits) {
            table[cdCode][fips] = cdHits[cdCode] / totalHits;
          }
        }
      } else {
        // border-splitting fallback via inverse distance weighting (IDW)
        const cdDists = [];
        stateCds.forEach(cdFeat => {
          if (cdFeat.centroid) {
            const dx = cdFeat.centroid[0] - cent[0];
            const dy = cdFeat.centroid[1] - cent[1];
            const distSq = dx * dx + dy * dy;
            cdDists.push({ cdCode: cdFeat.properties.cd_code, dist: Math.sqrt(distSq) });
          }
        });

        cdDists.sort((a, b) => a.dist - b.dist);

        if (cdDists.length > 0) {
          const closest = cdDists[0];
          const second = cdDists[1];

          // if the second closest district is far away, the county is safely inside the closest district
          if (!second || (second.dist / Math.max(0.1, closest.dist)) > 2.5) {
            table[closest.cdCode][fips] = 1.0;
          } else if (second && !cdDists[2]) {
            const invClosest = 1 / (closest.dist * closest.dist || 0.01);
            const invSecond = 1 / (second.dist * second.dist || 0.01);
            const sumInv = invClosest + invSecond;

            table[closest.cdCode][fips] = invClosest / sumInv;
            table[second.cdCode][fips] = invSecond / sumInv;
          } else {
            // otherwise, the county is split/on the border, so smoothly distribute weights using IDW
            const topN = cdDists.slice(0, Math.min(4, cdDists.length));
            let sumInv = 0;
            const invDists = topN.map(d => {
              const inv = 1 / (d.dist || 0.01);
              sumInv += inv;
              return { cdCode: d.cdCode, inv };
            });
            invDists.forEach(({ cdCode, inv }) => {
              table[cdCode][fips] = inv / sumInv;
            });
          }
        }
      }
    });
  }

  // inject proxy split proportions if available
  if (proxyVotesTable || Object.keys(countyPartisanBaseline).length > 0) {
    for (const cdCode in table) {
      const fipsList = table[cdCode];
      for (const fips in fipsList) {
        const val = fipsList[fips];
        if (typeof val !== 'number' || !(val > 0)) continue;

        const split = getCountyBaselineSplit(fips);
        if (!split) continue;

        table[cdCode][fips] = {
          dem: split.dem * val,
          rep: split.rep * val,
          other: split.other * val,
          _xw: true
        };
      }
    }
  }

  // ensure geographically small or unmatched districts are not left empty
  for (const cdCode in table) {
    const assignedCounties = Object.keys(table[cdCode]);
    if (assignedCounties.length === 0) {
      const statePo = cdCode.includes('-') ? cdCode.split('-')[0].toUpperCase() : cdCode.slice(0, 2).toUpperCase();
      const stateCds = cdsByState[statePo] || [];
      const cdFeat = stateCds.find(f => f.properties.cd_code === cdCode);

      if (cdFeat && cdFeat.centroid) {
        const stateCounties = countiesByState[statePo] || [];
        let matchedCountyFips = null;

        // find which county actually contains the CD's centroid
        for (let i = 0; i < stateCounties.length; i++) {
          const c = stateCounties[i];
          if (c.geometry && pointInGeom(cdFeat.centroid, c.geometry)) {
            matchedCountyFips = String(c.id || c.fips || "").padStart(5, '0');
            break;
          }
        }

        // fallback check: centroid distance check
        if (!matchedCountyFips) {
          let minDistance = Infinity;
          stateCounties.forEach(c => {
            const fips = String(c.id || c.fips || "").padStart(5, '0');
            const cent = c.centroid;
            if (cent) {
              const dx = cdFeat.centroid[0] - cent[0];
              const dy = cdFeat.centroid[1] - cent[1];
              const distSq = dx * dx + dy * dy;
              if (distSq < minDistance) {
                minDistance = distSq;
                matchedCountyFips = fips;
              }
            }
          });
        }

        if (matchedCountyFips) {
          const split = getCountyBaselineSplit(matchedCountyFips);
          table[cdCode][matchedCountyFips] = split
            ? { dem: split.dem, rep: split.rep, other: split.other, _xw: true }
            : 1.0;
        }
      }
    }
  }

  // urban district rescue pass
  for (const statePo in cdsByState) {
    const stateCds = cdsByState[statePo];
    const stateCounties = countiesByState[statePo] || [];
    if (stateCds.length <= 2) continue;

    stateCounties.forEach(c => {
      const fips = String(c.id || c.fips || "").padStart(5, '0');
      if (!c.centroid) return;

      let claimingCds = 0;
      let totalWeight = 0;
      for (const cdCode in table) {
        if (table[cdCode][fips] !== undefined) {
          claimingCds++;
          totalWeight += (typeof table[cdCode][fips] === 'number' ? table[cdCode][fips] : 0);
        }
      }

      const countyBboxRaw = c.bbox || (() => {
        try { const b = d3.geoPath().bounds(c); return [b[0][0], b[0][1], b[1][0], b[1][1]]; } catch (e) { return null; }
      })();
      if (!countyBboxRaw) return;

      let countyBboxForOverlap;
      if (coordinateSystem === "geographic") {
        const corners = [
          albersProj.invert([countyBboxRaw[0], countyBboxRaw[1]]),
          albersProj.invert([countyBboxRaw[0], countyBboxRaw[3]]),
          albersProj.invert([countyBboxRaw[2], countyBboxRaw[1]]),
          albersProj.invert([countyBboxRaw[2], countyBboxRaw[3]])
        ].filter(p => p && isFinite(p[0]) && isFinite(p[1]));

        if (corners.length >= 2) {
          const xs = corners.map(p => p[0]);
          const ys = corners.map(p => p[1]);
          countyBboxForOverlap = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
        } else {
          countyBboxForOverlap = null;
        }
      } else if (coordinateSystem === "scaled-screen") {
        countyBboxForOverlap = [
          countyBboxRaw[0] / 100,
          (610 - countyBboxRaw[3]) / 100,
          countyBboxRaw[2] / 100,
          (610 - countyBboxRaw[1]) / 100
        ];
      } else {
        countyBboxForOverlap = countyBboxRaw;
      }
      if (!countyBboxForOverlap) return;

      let overlappingCds = 0;
      const overlapCds = [];
      for (let i = 0; i < stateCds.length; i++) {
        const cdFeat = stateCds[i];
        if (!cdFeat.bbox) continue;
        const cb = cdFeat.bbox;
        if (cb[0] <= countyBboxForOverlap[2] && cb[2] >= countyBboxForOverlap[0] &&
          cb[1] <= countyBboxForOverlap[3] && cb[3] >= countyBboxForOverlap[1]) {
          overlappingCds++;
          const xOverlap = Math.max(0, Math.min(cb[2], countyBboxForOverlap[2]) - Math.max(cb[0], countyBboxForOverlap[0]));
          const yOverlap = Math.max(0, Math.min(cb[3], countyBboxForOverlap[3]) - Math.max(cb[1], countyBboxForOverlap[1]));
          const area = xOverlap * yOverlap;
          overlapCds.push({ cdCode: cdFeat.properties.cd_code, area });
        }
      }

      if (overlappingCds >= 3 && claimingCds < overlappingCds) {
        const totalArea = overlapCds.reduce((s, d) => s + d.area, 0);
        if (totalArea > 0) {
          const hasProxyData = {};
          for (const cdCode in table) {
            if (table[cdCode][fips] !== undefined && typeof table[cdCode][fips] !== 'number') {
              hasProxyData[cdCode] = true;
            }
          }

          overlapCds.forEach(({ cdCode, area }) => {
            if (!hasProxyData[cdCode]) {
              const weight = area / totalArea;
              const existing = table[cdCode][fips];
              if (existing === undefined || typeof existing === 'number') {
                if (typeof existing === 'number' && existing > 0) {
                  table[cdCode][fips] = existing * 0.5 + weight * 0.5;
                } else {
                  table[cdCode][fips] = weight;
                }
              }
            }
          });

          let flatSum = 0;
          const flatEntries = {};
          for (const cdCode in table) {
            if (table[cdCode][fips] !== undefined && typeof table[cdCode][fips] === 'number' && !hasProxyData[cdCode]) {
              flatSum += table[cdCode][fips];
              flatEntries[cdCode] = table[cdCode][fips];
            }
          }
          if (flatSum > 0) {
            for (const cdCode in flatEntries) {
              table[cdCode][fips] = flatEntries[cdCode] / flatSum;
            }
          }
        }
      }
    });
  }

  const countyWeightTotals = {};
  for (const cdCode in table) {
    const fipsList = table[cdCode];
    for (const fips in fipsList) {
      const val = fipsList[fips];
      if (val === undefined || val === null) continue;
      const w = getPieceWeight(val);
      if (!(w > 0)) continue;
      countyWeightTotals[fips] = (countyWeightTotals[fips] || 0) + w;
    }
  }

  for (const cdCode in table) {
    const fipsList = table[cdCode];
    for (const fips in fipsList) {
      const val = fipsList[fips];
      if (val === undefined || val === null) continue;
      const total = countyWeightTotals[fips];
      if (!(total > 0) || Math.abs(total - 1) < 1e-9) continue;

      const w = getPieceWeight(val);
      if (!(w > 0)) {
        delete fipsList[fips];
        continue;
      }

      const scale = 1 / total;
      if (typeof val === 'number') {
        fipsList[fips] = val * scale;
      } else {
        fipsList[fips] = {
          dem: val.dem * scale,
          rep: val.rep * scale,
          other: val.other * scale,
          _xw: val._xw
        };
      }
    }
  }

  return table;
}

// computes district-level results with strict county-level partisan weight normalization
function computeCdMargins(table, fipsResults, demCandId, repCandId, tpCandidatesInGame) {
  const cdMargins = {};
  const cdTotals = {};
  const countyHistTotals = {}; // pre-pass aggregator for fallback county totals

  function parseVotes(obj) {
    if (!obj) return { d: 0, r: 0, o: 0 };

    if (Array.isArray(obj)) {
      const d = Number(obj[0] || 0);
      const r = Number(obj[1] || 0);
      const total = Number(obj[2] || 0);
      const o = Math.max(0, total - d - r);
      return { d, r, o };
    }

    if (typeof obj === 'object') {
      const d = Number(obj.dem || obj.d || obj.votes_dem || obj.dem_votes || obj.votes_d || 0);
      const r = Number(obj.rep || obj.r || obj.votes_rep || obj.rep_votes || obj.votes_r || 0);
      const o = Number(obj.other || obj.oth || obj.o || obj.votes_other || obj.other_votes || obj.votes_o || obj.votes_oth || 0);
      return { d, r, o };
    }

    return { d: 0, r: 0, o: 0 };
  }

  // sum up county-level totals from the loaded fallback table
  const keys = Object.keys(table || {});
  if (keys.length > 0) {
    const firstKey = keys[0];
    const firstVal = table[firstKey];

    if (Array.isArray(firstVal)) {
      for (const cdCode in table) {
        const arr = table[cdCode];
        if (Array.isArray(arr)) {
          arr.forEach(piece => {
            const fips = String(piece.fips || piece.f || "").replace(/\D/g, '').padStart(5, '0');
            const { d, r, o } = parseVotes(piece);
            if (!countyHistTotals[fips]) countyHistTotals[fips] = { dem: 0, rep: 0, other: 0 };
            countyHistTotals[fips].dem += d;
            countyHistTotals[fips].rep += r;
            countyHistTotals[fips].other += o;
          });
        }
      }
    } else if (typeof firstVal === 'object' && firstVal !== null) {
      const innerKeys = Object.keys(firstVal);
      if (innerKeys.length > 0) {
        const firstInnerKey = innerKeys[0];
        const isFirstKeyFips = /^(US)?\d{4,5}$/i.test(firstKey);
        const isInnerKeyFips = /^(US)?\d{4,5}$/i.test(firstInnerKey);

        if (isFirstKeyFips) {
          for (const fips in table) {
            const cdPieces = table[fips];
            const cleanFips = String(fips).replace(/\D/g, '').padStart(5, '0');
            for (const cdCode in cdPieces) {
              const { d, r, o } = parseVotes(cdPieces[cdCode]);
              if (!countyHistTotals[cleanFips]) countyHistTotals[cleanFips] = { dem: 0, rep: 0, other: 0 };
              countyHistTotals[cleanFips].dem += d;
              countyHistTotals[cleanFips].rep += r;
              countyHistTotals[cleanFips].other += o;
            }
          }
        } else if (isInnerKeyFips) {
          for (const cdCode in table) {
            const fipsList = table[cdCode];
            for (const fips in fipsList) {
              const cleanFips = String(fips).replace(/\D/g, '').padStart(5, '0');
              const { d, r, o } = parseVotes(fipsList[fips]);
              if (!countyHistTotals[cleanFips]) countyHistTotals[cleanFips] = { dem: 0, rep: 0, other: 0 };
              countyHistTotals[cleanFips].dem += d;
              countyHistTotals[cleanFips].rep += r;
              countyHistTotals[cleanFips].other += o;
            }
          }
        } else {
          for (const cdCode in table) {
            const val = table[cdCode];
            const { d, r, o } = parseVotes(val);

            const statePrefix = cdCode.includes('-') ? cdCode.split('-')[0].toUpperCase() : cdCode.slice(0, 2);

            let sumRD = 0, sumRR = 0, sumRO = 0, count = 0;
            for (const fips in fipsResults) {
              const res = fipsResults[fips];
              const isMatch = (res.state_po && res.state_po.toUpperCase() === statePrefix) || fips.startsWith(statePrefix);

              if (isMatch) {
                const rD = res.baseDem > 0 ? (res.curDem / res.baseDem) : 1;
                const rR = res.baseRep > 0 ? (res.curRep / res.baseRep) : 1;
                const rO = res.baseOth > 0 ? (res.curOth / res.baseOth) : 1;
                sumRD += rD; sumRR += rR; sumRO += rO;
                count++;
              }
            }
            const avgRD = count > 0 ? (sumRD / count) : 1;
            const avgRR = count > 0 ? (sumRR / count) : 1;
            const avgRO = count > 0 ? (sumRO / count) : 1;

            if (!cdTotals[cdCode]) {
              cdTotals[cdCode] = { dem: 0, rep: 0, other: 0, tp: {} };
            }
            cdTotals[cdCode].dem += d * avgRD;
            cdTotals[cdCode].rep += r * avgRR;
            cdTotals[cdCode].other += o * avgRO;

            if (tpCandidatesInGame && tpCandidatesInGame.length > 0) {
              tpCandidatesInGame.forEach(candId => {
                let sumShare = 0, fipsCount = 0;
                for (const fips in fipsResults) {
                  if (fips.startsWith(statePrefix)) {
                    const res = fipsResults[fips];
                    if (res.tpShares && res.tpShares[candId] !== undefined) {
                      sumShare += res.tpShares[candId];
                      fipsCount++;
                    }
                  }
                }
                const share = fipsCount > 0 ? (sumShare / fipsCount) : (1 / tpCandidatesInGame.length);
                cdTotals[cdCode].tp[candId] = (cdTotals[cdCode].tp[candId] || 0) + (o * avgRO * share);
              });
            }
          }
        }
      }
    }
  }

  // distribute votes using partisan piece weights
  function addPiece(cdCode, fips, pieceData) {
    if (!cdTotals[cdCode]) {
      cdTotals[cdCode] = { dem: 0, rep: 0, other: 0, tp: {} };
    }

    const cleanF = String(fips).replace(/\D/g, '').padStart(5, '0');
    const res = fipsResults[cleanF];
    if (!res) return;

    let pieceDem = 0;
    let pieceRep = 0;
    let pieceOth = 0;

    if (typeof pieceData === 'number') {
      const weight = pieceData;
      pieceDem = res.curDem * weight;
      pieceRep = res.curRep * weight;
      pieceOth = res.curOth * weight;
    } else if (pieceData && typeof pieceData === 'object' && pieceData._xw) {
      const spatialWeight = pieceData.dem + pieceData.rep + pieceData.other;
      if (spatialWeight > 0) {
        const demShare = pieceData.dem / spatialWeight;
        const repShare = pieceData.rep / spatialWeight;
        const othShare = pieceData.other / spatialWeight;

        const rD = res.baseDem > 0 ? (res.curDem / res.baseDem) : 1;
        const rR = res.baseRep > 0 ? (res.curRep / res.baseRep) : 1;
        const rO = res.baseOth > 0 ? (res.curOth / res.baseOth) : 1;

        const countyTotal = res.curDem + res.curRep + res.curOth;
        let scaledDem = demShare * rD;
        let scaledRep = repShare * rR;
        let scaledOth = othShare * rO;
        let totalScaled = scaledDem + scaledRep + scaledOth;

        if (totalScaled > 0) {
          pieceDem = countyTotal * spatialWeight * (scaledDem / totalScaled);
          pieceRep = countyTotal * spatialWeight * (scaledRep / totalScaled);
          pieceOth = countyTotal * spatialWeight * (scaledOth / totalScaled);
        } else {
          pieceDem = countyTotal * spatialWeight * demShare;
          pieceRep = countyTotal * spatialWeight * repShare;
          pieceOth = countyTotal * spatialWeight * othShare;
        }
      }
    } else {
      const { d, r, o } = parseVotes(pieceData);
      const hist = countyHistTotals[cleanF];

      // convert to partisan segment weight shares relative to the fallback dataset
      const wD = (hist && hist.dem > 0) ? (d / hist.dem) : 0;
      const wR = (hist && hist.rep > 0) ? (r / hist.rep) : 0;
      const wO = (hist && hist.other > 0) ? (o / hist.other) : 0;

      // multiply active game county results by fallback partisan weight shares
      // falls back to raw ratio scaling if the decade segment total is 0
      pieceDem = (hist && hist.dem > 0) ? (res.curDem * wD) : (d * (res.baseDem > 0 ? res.curDem / res.baseDem : 1));
      pieceRep = (hist && hist.rep > 0) ? (res.curRep * wR) : (r * (res.baseRep > 0 ? res.curRep / res.baseRep : 1));
      pieceOth = (hist && hist.other > 0) ? (res.curOth * wO) : (o * (res.baseOth > 0 ? res.curOth / res.baseOth : 1));
    }

    cdTotals[cdCode].dem += pieceDem;
    cdTotals[cdCode].rep += pieceRep;
    cdTotals[cdCode].other += pieceOth;

    // distribute third party/other votes
    const tpShares = res.tpShares || {};
    if (tpCandidatesInGame && tpCandidatesInGame.length > 0) {
      tpCandidatesInGame.forEach(candId => {
        const share = (tpShares && tpShares[candId] !== undefined) ? tpShares[candId] : (1 / tpCandidatesInGame.length);
        cdTotals[cdCode].tp[candId] = (cdTotals[cdCode].tp[candId] || 0) + (pieceOth * share);
      });
    }
  }

  // run distribution loop
  if (keys.length > 0) {
    const firstKey = keys[0];
    const firstVal = table[firstKey];

    if (Array.isArray(firstVal)) {
      for (const cdCode in table) {
        const arr = table[cdCode];
        if (Array.isArray(arr)) {
          arr.forEach(piece => {
            const fips = String(piece.fips || piece.f || "").replace(/\D/g, '').padStart(5, '0');
            addPiece(cdCode, fips, piece);
          });
        }
      }
    } else if (typeof firstVal === 'object' && firstVal !== null) {
      const innerKeys = Object.keys(firstVal);
      if (innerKeys.length > 0) {
        const firstInnerKey = innerKeys[0];
        const isFirstKeyFips = /^(US)?\d{4,5}$/i.test(firstKey);
        const isInnerKeyFips = /^(US)?\d{4,5}$/i.test(firstInnerKey);

        if (isFirstKeyFips) {
          for (const fips in table) {
            const cdPieces = table[fips];
            for (const cdCode in cdPieces) {
              addPiece(cdCode, fips, cdPieces[cdCode]);
            }
          }
        } else if (isInnerKeyFips) {
          for (const cdCode in table) {
            const fipsList = table[cdCode];
            for (const fips in fipsList) {
              addPiece(cdCode, fips, fipsList[fips]);
            }
          }
        }
      }
    }
  }

  for (const cdCode in cdTotals) {
    const { dem, rep, other, tp } = cdTotals[cdCode];
    const total = dem + rep + other;
    const margin = total > 0 ? (dem - rep) / total : 0;
    cdMargins[cdCode] = { dem, rep, other, tp, margin };
  }

  return cdMargins;
}

function getCustomPreference(key, defaultVal) {
  try {
    const prefs = JSON.parse(localStorage.getItem('tml_custom_preferences')) || {};
    return prefs.hasOwnProperty(key) ? prefs[key] : defaultVal;
  } catch (e) {
    return defaultVal;
  }
}

// suspends map re-renders while painting states or adjusting sliders
let isUserInteracting = false;
window.addEventListener("pointerdown", (e) => {
  if (e.target && (e.target.tagName === "INPUT" || e.target.closest("#map_controls") || e.target.closest("#redraw_panel") || e.target.closest("#cd_vintage_selector") || e.target.closest("#more_modes_selector"))) {
    isUserInteracting = true;
  }
}, { capture: true });
window.addEventListener("pointerup", () => {
  if (isUserInteracting) {
    isUserInteracting = false;
    if (window._triggerPrecinctUpdate) window._triggerPrecinctUpdate();
  }
}, { capture: true });

// inject button into DOM
function injectCountyMapButton() {
  if (!document.getElementById("county_map_button")) {
    const btn = document.createElement("button");
    btn.className = "final_menu_button";
    btn.id = "county_map_button";
    btn.textContent = "County Map";
    btn.onclick = countyMapScreenHtml;

    const ref = document.getElementById("final_election_map_button");
    if (ref) ref.parentNode.insertBefore(btn, ref.nextSibling);
  }
}

// helper to detect if active page background is dark or light
function getAdaptiveTextColor() {
  try {
    // start checking at game_window or main_content_area before falling back to body
    let el = document.getElementById("game_window") ||
      document.getElementById("main_content_area") ||
      document.body;

    while (el && el !== document) {
      const bg = window.getComputedStyle(el).backgroundColor;
      if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
        const rgb = bg.match(/\d+/g);
        if (rgb && rgb.length >= 3) {
          const r = parseInt(rgb[0], 10);
          const g = parseInt(rgb[1], 10);
          const b = parseInt(rgb[2], 10);
          const a = rgb.length >= 4 ? parseFloat(rgb[3]) : 1;
          if (a > 0) {
            // W3C perceived brightness formula
            const brightness = (r * 299 + g * 587 + b * 114) / 1000;
            return brightness < 128 ? '#ffffff' : '#000000';
          }
        }
      }
      el = el.parentElement;
    }
  } catch (e) { }
  return '#000000';
}

function getAdaptiveControlBg() {
  return getAdaptiveTextColor() === '#ffffff' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
}

// shared HTML chunks
function getMapControlsHtml(historicalYear) {
  const histShort = historicalYear ? String(historicalYear).slice(-2) : '08';
  const textColor = getAdaptiveTextColor();
  const controlBg = getAdaptiveControlBg();

  return `
        <div id="map_controls" style="display: flex; justify-content: center; flex-wrap: wrap; gap: 15px; margin-bottom: 10px; font-family: Arial, sans-serif; font-size: 14px; background: ${controlBg}; padding: 10px; border-radius: 6px; color: ${textColor}; align-items: center;">
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="choropleth" checked> Margin</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="voteshare"> Vote Share</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="binary"> Solid Colors</label>
           <label style="cursor:pointer;" title="Bivariate palette based on total votes to highlight populous areas"><input type="radio" name="map_mode" value="density"> Margin + Density</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="proportional"> Proportional</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="flipped"> Flipped</label>
           <label style="cursor:pointer;"><input type="radio" name="map_mode" value="shift"> Shift (from '${histShort})</label>

           <select id="more_modes_selector" style="font-size:13px; border:1px solid #ccc; border-radius:3px; padding:2px; font-family:sans-serif; cursor:pointer; color:#000; background:#fff;">
               <option value="" selected>More...</option>
               <option value="redraw" style="color: #d9534f; font-weight: bold;">Redraw the States</option>
           </select>

           <select id="cd_vintage_selector" style="display:none; font-size:12px; border:1px solid #ccc; border-radius:3px; padding:2px; margin-left:10px; font-family:sans-serif; color:#000; background:#fff;"></select>
        </div>
        <p id="county_map_status" style="margin-top: 0; text-align:center; color: ${textColor};"><i>Loading map data (this may take a moment)...</i></p>
    `;
}

function getMapInstructionsHtml(mode) {
  let baseZoomText = mode === 'seamless'
    ? "<i>Scroll to zoom, click and drag to pan. Scroll all the way out to return to State Map.</i>"
    : "<i>Scroll to zoom, click and drag to pan.</i>";

  const textColor = getAdaptiveTextColor();
  const highlightColor = textColor === '#ffffff' ? '#66b2ff' : '#0056b3';

  return `
        <div id="redraw_instructions" style="margin-top:5px; font-size:12px; text-align:center; display:none; font-weight:bold; color:${highlightColor};">
            Right-Click & Drag to paint. Click to paint county, Shift+Click for state. Drag map to pan.
        </div>
        <div id="normal_instructions" style="margin-top:5px; font-size:12px; text-align:center; color:${textColor};">
            ${baseZoomText}
        </div>
    `;
}

const REDRAW_PANEL_HTML = `
    <div id="redraw_panel" style="display:none; position:absolute; top:10px; right:10px; background:rgba(255,255,255,0.95); border:2px solid #333; border-radius:6px; width:280px; max-height:330px; flex-direction:column; box-shadow: 0 4px 8px rgba(0,0,0,0.4); z-index:10; font-family:sans-serif; text-align:left;">
        <div style="padding:10px; border-bottom:1px solid #ccc; background:#f8f9fa; border-radius:4px 4px 0 0;">
            <h4 style="margin:0 0 4px 0; color:#000; display:flex; justify-content:space-between;">
                <span>🖍️ Redraw the States</span>
                <span id="rs_ev_tracker" style="font-size:12px; font-weight:normal; color:#0056b3;">0 / 538 EV</span>
            </h4>
            <div style="display:flex; gap:5px; flex-wrap:wrap; font-size:11px; margin-top:6px;">
                <button id="rs_btn_new" style="flex:1; cursor:pointer;">+ New</button>
                <button id="rs_btn_existing" style="flex:1; cursor:pointer;" title="Load actual states">Load US</button>
                <button id="rs_btn_random" style="flex:1; cursor:pointer;" title="Generate random states">Randomize</button>
                <button id="rs_btn_clear" style="flex:1; cursor:pointer; color:red;">Clear</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:10px; margin-top:8px; color:#555;">
                <div style="display:flex; gap:6px;">
                    <label style="cursor:pointer;"><input type="checkbox" id="rs_toggle_labels" checked> labels</label>
                    <label style="cursor:pointer;"><input type="checkbox" id="rs_toggle_counties"> counties</label>
                </div>
                <select id="rs_sort_mode" style="font-size:10px; border:1px solid #ccc; border-radius:3px; padding:1px;">
                    <option value="id">sort: id</option>
                    <option value="name">sort: a-z</option>
                    <option value="ev">sort: ev</option>
                </select>
            </div>
        </div>
        <div id="redraw_list" style="flex:1; overflow-y:auto; padding:5px; background:#fff;"></div>
        <div id="rs_results_panel" style="border-top:1px solid #ccc; padding:6px 8px; background:#f8f9fa; font-size:11px; font-family:sans-serif; display:none;"></div>
    </div>
`;

// determine active and historical years dynamically from current campaign session data
function getActiveYears() {
  // fall back to the top-level configured values if game data is unavailable
  let current = CURRENT_YEAR || "1972";
  let historical = HISTORICAL_YEAR || "1968";
  try {
    const electionData = window.campaignTrail_temp || window.e;
    if (electionData && electionData.election) {
      const activeY = electionData.election.year || (electionData.election.fields && electionData.election.fields.year);
      if (activeY) {
        current = String(activeY);
        historical = String(parseInt(activeY, 10) - 4);
      }
    }
  } catch (e) { }

  // adjust historical shift year dynamically if shuffler list is loaded
  if (window.MW_SHUFFLER_DATA && window.MW_SHUFFLER_DATA.years) {
    const yList = window.MW_SHUFFLER_DATA.years;
    const curYInt = parseInt(current, 10);
    if (yList.includes(curYInt)) {
      const idx = yList.indexOf(curYInt);
      if (idx > 0) {
        historical = String(yList[idx - 1]);
      }
    }
  }
  return { current, historical };
}

function getOrdinalSuffix(i) {
  const j = i % 10, k = i % 100;
  if (j === 1 && k !== 11) return i + "st";
  if (j === 2 && k !== 12) return i + "nd";
  if (j === 3 && k !== 13) return i + "rd";
  return i + "th";
}

function getDecennialCycle(vintage) {
  const v = parseInt(vintage, 10);
  if (v >= 118) return 2020;
  if (v >= 113 && v <= 117) return 2010;
  if (v >= 108 && v <= 112) return 2000;
  if (v >= 103 && v <= 107) return 1990;
  return 0;
}

function populateCdVintageSelector(year) {
  const selector = document.getElementById("cd_vintage_selector");
  if (!selector) return;

  selector.innerHTML = "";
  const vintages = [];

  for (let c = 63; c <= 119; c++) {
    const y = 1786 + c * 2;
    vintages.push({
      value: String(c),
      label: `${getOrdinalSuffix(c)} Congress (${y})`
    });
  }

  vintages.push({ value: "2026", label: "2026 (current)" });

  vintages.forEach(v => {
    const opt = document.createElement("option");
    opt.value = v.value;
    opt.textContent = v.label;
    selector.appendChild(opt);
  });

  const yr = parseInt(year, 10);

  if (yr >= 1912 && yr <= 2024) {
    const defaultCongress = Math.floor((yr - 1786) / 2);
    selector.value = String(defaultCongress);
  } else {
    selector.value = "2026";
  }
}

// inject into election map screen
function injectCountyMapInPlace(mode) {
  const mapContainer = document.getElementById("map_container");
  if (!mapContainer || document.getElementById("county_map_wrapper")) return;

  let toggleDiv, btnState, btnCounty;

  if (mode === 'together') {
    toggleDiv = document.createElement("div");
    toggleDiv.style.cssText = "display: flex; justify-content: center; gap: 10px; margin-bottom: 10px;";
    toggleDiv.innerHTML = `
            <button class="final_menu_button" id="btn_show_state_map" style="background:#ddd; color:#000;">State Map</button>
            <button class="final_menu_button" id="btn_show_county_map">County Map</button>
        `;
    mapContainer.parentNode.insertBefore(toggleDiv, mapContainer);
    btnState = toggleDiv.querySelector("#btn_show_state_map");
    btnCounty = toggleDiv.querySelector("#btn_show_county_map");
  }

  const originalChildren = Array.from(mapContainer.children);

  const countySvgContainer = document.createElement("div");
  countySvgContainer.id = "county_map_wrapper";
  countySvgContainer.style.display = "none";
  countySvgContainer.style.width = "100%";
  countySvgContainer.style.height = "100%";
  countySvgContainer.style.position = "relative";
  countySvgContainer.style.background = "#e2e6ea";
  countySvgContainer.style.overflow = "hidden";
  countySvgContainer.innerHTML = `
        <svg id="county_svg" viewBox="0 0 975 610" style="width: 100%; height: 100%; cursor: grab;"></svg>
        ${REDRAW_PANEL_HTML}
    `;
  mapContainer.appendChild(countySvgContainer);

  const controlsDiv = document.createElement("div");
  controlsDiv.id = "county_map_bottom_controls";
  controlsDiv.style.display = "none";
  controlsDiv.style.marginTop = "10px";

  // substitute historical year dynamically in the map mode label
  const { historical } = getActiveYears();
  controlsDiv.innerHTML = getMapControlsHtml(historical) + getMapInstructionsHtml(mode);

  // populate advanced dropdown items if precincts are active for the current year
  const selectorElement = controlsDiv.querySelector("#more_modes_selector");
  if (selectorElement) {
    const precinctsOption = document.createElement("option");
    precinctsOption.value = "precinct";
    precinctsOption.textContent = "Precincts";
    precinctsOption.style.color = "#0275d8";
    precinctsOption.style.fontWeight = "bold";
    selectorElement.appendChild(precinctsOption);

    const districtsOption = document.createElement("option");
    districtsOption.value = "districts";
    districtsOption.textContent = "Districts";
    districtsOption.style.color = "#17a2b8";
    districtsOption.style.fontWeight = "bold";
    selectorElement.appendChild(districtsOption);
  }

  const mapFooter = document.getElementById("map_footer");
  if (mapFooter) {
    mapFooter.parentNode.insertBefore(controlsDiv, mapFooter);
  } else {
    mapContainer.parentNode.insertBefore(controlsDiv, mapContainer.nextSibling);
  }

  let countyLoaded = false;

  window._switchToStateMap = function () {
    if (_precRafId) {
      cancelAnimationFrame(_precRafId);
      _precRafId = 0;
    }
    originalChildren.forEach(c => c.style.display = '');
    countySvgContainer.style.display = "none";
    controlsDiv.style.display = "none";
    const precMapDiv = document.getElementById("precinct_map_div");
    if (precMapDiv) precMapDiv.style.display = "none";
    if (mode === 'together') {
      btnState.style.background = "#ddd";
      btnState.style.color = "#000";
      btnCounty.style.background = "";
      btnCounty.style.color = "";
    }
  };

  window._switchToCountyMap = function (zoomX, zoomY) {
    originalChildren.forEach(c => c.style.display = 'none');
    countySvgContainer.style.display = "block";
    controlsDiv.style.display = "block";
    if (mode === 'together') {
      btnCounty.style.background = "#ddd";
      btnCounty.style.color = "#000";
      btnState.style.background = "";
      btnState.style.color = "";
    }

    const handleZoom = () => {
      if (mode === 'seamless' && zoomX !== undefined && zoomY !== undefined && window._d3zoom) {
        const k = 2.5;
        const tx = zoomX - zoomX * k;
        const ty = zoomY - zoomY * k;
        d3.select("#county_svg").transition().duration(350).call(
          window._d3zoom.transform,
          d3.zoomIdentity.translate(tx, ty).scale(k)
        );
      }
      if (_activeMlMap) {
        requestAnimationFrame(() => _activeMlMap && _activeMlMap.resize());
      }
    };

    if (!countyLoaded) {
      countyLoaded = true;
      loadAndDrawCountyMap(mode).then(handleZoom);
    } else {
      handleZoom();
    }
  };

  if (mode === 'together') {
    btnState.onclick = window._switchToStateMap;
    btnCounty.onclick = () => window._switchToCountyMap();
  } else if (mode === 'seamless') {
    if (!mapContainer.dataset.countyListenersAttached) {
      mapContainer.dataset.countyListenersAttached = "true";

      // desktop: mouse wheel zoom
      mapContainer.addEventListener("wheel", (e) => {
        if (countySvgContainer.style.display === "block") return;
        if (e.deltaY < 0) {
          e.preventDefault();
          const rect = mapContainer.getBoundingClientRect();
          const rx = ((e.clientX - rect.left) / rect.width) * 975;
          const ry = ((e.clientY - rect.top) / rect.height) * 610;
          window._switchToCountyMap(rx, ry);
        }
      }, { passive: false, capture: true });

      // mobile: pinch-to-zoom and double-tap
      let initialPinchDist = null;
      let lastTap = 0;

      mapContainer.addEventListener("touchstart", (e) => {
        if (countySvgContainer.style.display === "block") return;

        // double tap to zoom
        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTap;
        if (tapLength < 300 && tapLength > 0 && e.touches.length === 1) {
          e.preventDefault();
          const rect = mapContainer.getBoundingClientRect();
          const rx = ((e.touches[0].clientX - rect.left) / rect.width) * 975;
          const ry = ((e.touches[0].clientY - rect.top) / rect.height) * 610;
          window._switchToCountyMap(rx, ry);
        }
        lastTap = currentTime;

        // pinch to zoom initialize
        if (e.touches.length === 2) {
          initialPinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        }
      }, { passive: false });

      mapContainer.addEventListener("touchmove", (e) => {
        if (countySvgContainer.style.display === "block" || !initialPinchDist) return;
        if (e.touches.length === 2) {
          const currentDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );

          // if user spreads fingers by more than 30px, zoom in
          if (currentDist > initialPinchDist + 30) {
            e.preventDefault();
            initialPinchDist = null;
            const rect = mapContainer.getBoundingClientRect();
            const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
            const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
            const rx = ((centerX - rect.left) / rect.width) * 975;
            const ry = ((centerY - rect.top) / rect.height) * 610;
            window._switchToCountyMap(rx, ry);
          }
        }
      }, { passive: false });

      mapContainer.addEventListener("touchend", () => { initialPinchDist = null; });
    }
  }
}

// module-level caches
const _countyMapCache = { current: {}, historical: {}, us: null };
const _spatialGraphCache = { adjacencyByFips: null, eigenvectorsByState: {} };
const _districtCache = { year: null, votes: {}, geojson: {} };
const _simCache = { signature: null, data: null };
const _customStatesCache = { states: {}, countyToCustom: {}, counter: 1 };

let _activeMlMap = null;
let _activeMlMapReady = false;
let _precinctLayersAdded = false;
let _districtLayersAdded = false;
let _fipsMultipliers = {};
let _precRafId = 0;
let _precViewDirty = true;
let _precVisCache = null;
let _precColorCache = {};
let _cdCurrentVintage = null;
let _currentDistrictMargins = {};
let _lastCdFillExpr = null;
let _lastCdFillSig = null;

function destroyActiveMlMap() {
  if (_precRafId) {
    cancelAnimationFrame(_precRafId);
    _precRafId = 0;
  }
  if (_activeMlMap) {
    try {
      _activeMlMap.remove();
    } catch (e) {
      console.warn("Could not cleanly remove MapLibre instance:", e);
    }
    _activeMlMap = null;
    _activeMlMapReady = false;
    _precinctLayersAdded = false;
    _districtLayersAdded = false;
    _precColorCache = {};
    _precVisCache = null;
    _precViewDirty = true;
    _lastCdFillExpr = null;
    _lastCdFillSig = null;
  }
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true" || (existing.readyState && existing.readyState === "complete")) {
        return resolve();
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", (err) => reject(err), { once: true });
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.dataset.loaded = "false";
    s.onload = () => { s.dataset.loaded = "true"; resolve(); };
    s.onerror = (err) => reject(err);
    document.head.appendChild(s);
  });
}

function ensureMapLibreScript() {
  if (window.maplibregl) return Promise.resolve();
  if (!document.getElementById("maplibre_css")) {
    const link = document.createElement("link");
    link.id = "maplibre_css";
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/maplibre-gl@4.1.3/dist/maplibre-gl.css";
    document.head.appendChild(link);
  }
  return loadScript("https://unpkg.com/maplibre-gl@4.1.3/dist/maplibre-gl.js");
}

function ensurePmTilesScript() {
  if (window.pmtiles) return Promise.resolve();
  return loadScript("https://unpkg.com/pmtiles@3.0.3/dist/pmtiles.js");
}

function invalidateDistrictCacheIfYearChanged() {
  if (_districtCache.year !== CURRENT_YEAR) {
    _districtCache.year = CURRENT_YEAR;
    _districtCache.votes = {};
    _districtCache.geojson = {};
    _fipsMultipliers = {};
    _currentDistrictMargins = {};
    _cdCurrentVintage = null;
    _lastCdFillExpr = null;
    _lastCdFillSig = null;
  }
}

async function ensureFipsMultipliers(baseCurrentMap, fipsResults, tpCandidatesInGame) {
  if (Object.keys(_fipsMultipliers).length > 0) return _fipsMultipliers;

  const loadedPmTilesYear = PMTILES_URLS[CURRENT_YEAR] ? CURRENT_YEAR : "2008";
  let pmTilesCountyMap = {};
  if (loadedPmTilesYear === CURRENT_YEAR) {
    pmTilesCountyMap = baseCurrentMap;
  } else if (_countyMapCache.current[loadedPmTilesYear]) {
    _countyMapCache.current[loadedPmTilesYear].forEach(c => pmTilesCountyMap[c.fips] = c);
  } else if (_countyMapCache.historical[loadedPmTilesYear]) {
    _countyMapCache.historical[loadedPmTilesYear].forEach(c => pmTilesCountyMap[c.fips] = c);
  } else {
    try {
      const pmRaw = await fetch(`https://raw.githubusercontent.com/StrawberryMaster/StrawberryMaster.github.io/refs/heads/master/scripts/county_results_${loadedPmTilesYear}.min.json`).then(r => r.json());
      pmRaw.forEach(c => pmTilesCountyMap[String(c.fips).padStart(5, '0')] = c);
      if (!_countyMapCache.current[loadedPmTilesYear]) {
        _countyMapCache.current[loadedPmTilesYear] = pmRaw;
      }
    } catch (e) {
      pmTilesCountyMap = baseCurrentMap;
    }
  }

  for (const fips in fipsResults) {
    const res = fipsResults[fips];
    const pmCounty = pmTilesCountyMap[fips] || res;
    const pmDem = pmCounty.votes_dem || res.baseDem || 1;
    const pmRep = pmCounty.votes_rep || res.baseRep || 1;
    const pmOth = pmCounty.votes_other || res.baseOth || 1;

    _fipsMultipliers[fips] = {
      mD: pmDem > 0 ? res.curDem / pmDem : 1,
      mR: pmRep > 0 ? res.curRep / pmRep : 1,
      mO: pmOth > 0 ? res.curOth / pmOth : 1,
      tpShares: res.tpShares || {}
    };
  }
  return _fipsMultipliers;
}

// monkey-patch the core endgame screen functions
const screensToWrap = [
  "overallResultsHtml",
  "finalMapScreenHtml",
  "stateResultsHtml",
  "overallDetailsHtml",
  "furtherReadingHtml",
  "beginNewGameHtml"
];

screensToWrap.forEach(fnName => {
  if (typeof window[fnName] === "function" && !window[fnName].patchedForCountyMap) {
    const originalFn = window[fnName];
    window[fnName] = function (...args) {
      destroyActiveMlMap();
      if (fnName === "beginNewGameHtml") {
        _simCache.signature = null;
        _simCache.data = null;
      }
      originalFn.apply(this, args);

      const mode = getCustomPreference('countyZoom', 'separate');
      if (mode === 'separate') {
        setTimeout(injectCountyMapButton, 10);
      } else if (mode === 'together' || mode === 'seamless') {
        // only attach if we are exactly on the map screen
        if (fnName === 'finalMapScreenHtml') {
          setTimeout(() => injectCountyMapInPlace(mode), 10);
        }
      }
    };
    window[fnName].patchedForCountyMap = true;
  }
});

// setup separate screen mode
function countyMapScreenHtml() {
  destroyActiveMlMap();

  const gameHeader = document.querySelector(".game_header");
  const headerHtml = gameHeader ? gameHeader.outerHTML : `<div class="game_header">${window.corrr}</div>`;

  // substitute historical year dynamically in the map mode label
  const activeY = getActiveYears();
  const textColor = getAdaptiveTextColor();

  document.getElementById("game_window").innerHTML = `
		${gameHeader ? gameHeader.outerHTML : `<div class="game_header">${window.corrr}</div>`}
		<div id="main_content_area" style="padding-bottom: 20px; position:relative;">
			<h3 style="margin-bottom: 5px; color: ${textColor};">SIMULATED COUNTY RESULTS</h3>

			${getMapControlsHtml(activeY.historical)}

            <div id="county_map_container" style="position:relative; width:100%; height:350px; display:flex; justify-content:center; align-items:center; background:#e2e6ea; border:1px solid #ccc; overflow:hidden;">
               <svg id="county_svg" viewBox="0 0 975 610" style="width: 100%; height: 100%; cursor: grab;"></svg>
               ${REDRAW_PANEL_HTML}
            </div>

            ${getMapInstructionsHtml('separate')}
        </div>
        <button class="final_menu_button" id="overall_results_button">Final Election Results</button>
        <button class="final_menu_button" id="final_election_map_button">Election Map</button>
        <button class="final_menu_button" id="county_map_button" disabled>County Map</button>
        <button class="final_menu_button" id="state_results_button">Results by State</button>
        <button class="final_menu_button" id="overall_details_button">Overall Results Details</button>
		<button class="final_menu_button" id="recommended_reading_button">Further Reading</button>
        <button class="final_menu_button" id="play_again_button">Play Again!</button>
    `;

  const moreSelector = document.getElementById("more_modes_selector");
  if (moreSelector) {
    const pr = document.createElement("option");
    pr.value = "precinct";
    pr.textContent = "Precincts";
    pr.style.color = "#0275d8";
    pr.style.fontWeight = "bold";
    moreSelector.appendChild(pr);

    const ds = document.createElement("option");
    ds.value = "districts";
    ds.textContent = "Districts";
    ds.style.color = "#17a2b8";
    ds.style.fontWeight = "bold";
    moreSelector.appendChild(ds);
  }

  document.getElementById("overall_results_button").onclick = window.overallResultsHtml;
  document.getElementById("final_election_map_button").onclick = window.finalMapScreenHtml;
  document.getElementById("state_results_button").onclick = window.stateResultsHtml;
  document.getElementById("overall_details_button").onclick = window.overallDetailsHtml;
  document.getElementById("play_again_button").onclick = window.beginNewGameHtml;
  if (document.getElementById("recommended_reading_button") && window.furtherReadingHtml) {
    document.getElementById("recommended_reading_button").onclick = window.furtherReadingHtml;
  }

  loadAndDrawCountyMap('separate');
}

// the actual county map rendering function
async function loadAndDrawCountyMap(mode) {
  // restore native Blob constructor
  // seems funny, but is necessary to get it working on mods like OBN
  try {
    new window.Blob([]);
  } catch (e) {
    try {
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      document.body.appendChild(iframe);
      window.Blob = iframe.contentWindow.Blob;
      document.body.removeChild(iframe);
    } catch (recoveryError) {
      console.error("Failed to recover native Blob constructor:", recoveryError);
    }
  }

  const activeYears = getActiveYears();
  CURRENT_YEAR = activeYears.current;
  HISTORICAL_YEAR = activeYears.historical;

  const loadedPmTilesYear = PMTILES_URLS[CURRENT_YEAR] ? CURRENT_YEAR : "2008";

  destroyActiveMlMap();

  invalidateDistrictCacheIfYearChanged();

  // load only core SVG scripts upfront
  const coreScripts = [];
  if (!window.d3) coreScripts.push(loadScript("https://cdn.jsdelivr.net/npm/d3@7"));
  if (!window.topojson) coreScripts.push(loadScript("https://cdn.jsdelivr.net/npm/topojson@3.0.2/dist/topojson.min.js"));

  if (coreScripts.length > 0) {
    try {
      await Promise.all(coreScripts);
    } catch (err) {
      console.error("Could not load core rendering libraries:", err);
    }
  }

  // non-blocking background prefetch for MapLibre so it's ready when user clicks Districts or Precincts
  ensureMapLibreScript().catch(() => { });

  if (!window.MW_SHUFFLER_DATA) {
    try {
      await loadScript("https://strawberrymaster.github.io/scripts/shuffler-data.js");
    } catch (err) {
      console.warn("Could not load shuffler data script:", err);
    }
  }
  if (!window.MW_COUNTIES_TOPO) {
    try {
      await loadScript("https://strawberrymaster.github.io/scripts/counties-albers-10m.js");
    } catch (err) {
      console.warn("Could not load counties topo script:", err);
    }
  }

  try {
    let countyResultsRaw, countyResultsHistoricalRaw, us;
    const electionData = window.campaignTrail_temp || window.e;

    // perform fetch and baseline adjustments only if cache is empty for the current years
    if (!_countyMapCache.current[CURRENT_YEAR] || !_countyMapCache.historical[HISTORICAL_YEAR] || !_countyMapCache.us) {
      let raw = [];
      let rawHistorical = [];
      let usData;

      // use the mapwise topojson if it was successfully loaded, otherwise fetch from npm
      if (window.MW_COUNTIES_TOPO) {
        usData = window.MW_COUNTIES_TOPO;
      } else {
        const usMapUrl = "https://cdn.jsdelivr.net/npm/us-atlas@3/counties-albers-10m.json";
        usData = await fetch(usMapUrl).then(r => r.json());
      }

      const useShuffler = window.MW_SHUFFLER_DATA &&
        window.MW_SHUFFLER_DATA.years &&
        window.MW_SHUFFLER_DATA.years.includes(parseInt(CURRENT_YEAR, 10));

      if (useShuffler) {
        // map shuffler fields to county results format
        window.MW_SHUFFLER_DATA.counties.forEach(c => {
          const fips = String(c.f).padStart(5, '0');
          const curRes = c.r[CURRENT_YEAR];
          if (curRes) {
            raw.push({
              fips: fips,
              county_name: c.n,
              state_po: c.s,
              year: CURRENT_YEAR,
              votes_dem: curRes[0] || 0,
              votes_rep: curRes[1] || 0,
              votes_other: curRes[2] || 0,
              votes_all: (curRes[0] || 0) + (curRes[1] || 0) + (curRes[2] || 0),
              tp: c.tp ? c.tp[CURRENT_YEAR] : null
            });
          }
          const histRes = c.r[HISTORICAL_YEAR];
          if (histRes) {
            rawHistorical.push({
              fips: fips,
              county_name: c.n,
              state_po: c.s,
              year: HISTORICAL_YEAR,
              votes_dem: histRes[0] || 0,
              votes_rep: histRes[1] || 0,
              votes_other: histRes[2] || 0,
              votes_all: (histRes[0] || 0) + (histRes[1] || 0) + (histRes[2] || 0)
            });
          }
        });
      } else {
        // fall back to raw github json files
        const countyDataUrl = `https://raw.githubusercontent.com/StrawberryMaster/StrawberryMaster.github.io/refs/heads/master/scripts/county_results_${CURRENT_YEAR}.min.json`;
        const countyDataHistoricalUrl = `https://raw.githubusercontent.com/StrawberryMaster/StrawberryMaster.github.io/refs/heads/master/scripts/county_results_${HISTORICAL_YEAR}.min.json`;

        [raw, rawHistorical] = await Promise.all([
          fetch(countyDataUrl).then(r => r.json()),
          fetch(countyDataHistoricalUrl).then(r => r.json()).catch(() => [])
        ]);
      }

      // pre-standardize and pad FIPS keys to five characters
      raw.forEach(c => c.fips = String(c.fips).padStart(5, '0'));
      rawHistorical.forEach(c => c.fips = String(c.fips).padStart(5, '0'));

      const akBoroughMap = {
        "02020": { name: "Anchorage", d: ["02010", "02011", "02012", "02014", "02015", "02016", "02017", "02018", "02019", "02021", "02022", "02023", "02024", "02025"] },
        "02170": { name: "Matanuska-Susitna", d: ["02026", "02027", "02028"] },
        "02090": { name: "Fairbanks North Star", d: ["02029", "02030", "02031", "02032", "02033"] },
        "02110": { name: "Juneau", d: ["02003", "02004"] },
        "02122": { name: "Kenai Peninsula", d: ["02007", "02008", "02009"] },
        "02150": { name: "Kodiak Island", d: ["02006"] },
        "02130": { name: "Ketchikan Gateway", d: ["02001"] },
        "02198": { name: "Prince of Wales-Hyder", d: ["02001"] },
        "02275": { name: "Wrangell", d: ["02001"] },
        "02220": { name: "Sitka", d: ["02002"] },
        "02195": { name: "Petersburg", d: ["02002"] },
        "02282": { name: "Yakutat", d: ["02005"] },
        "02100": { name: "Haines", d: ["02005"] },
        "02230": { name: "Skagway", d: ["02005"] },
        "02105": { name: "Hoonah-Angoon", d: ["02005"] },
        "02063": { name: "Chugach", d: ["02034"] },
        "02066": { name: "Copper River", d: ["02034"] },
        "02261": { name: "Valdez-Cordova", d: ["02034"] },
        "02068": { name: "Denali", d: ["02034"] },
        "02240": { name: "Southeast Fairbanks", d: ["02035"] },
        "02290": { name: "Yukon-Koyukuk", d: ["02036"] },
        "02188": { name: "Northwest Arctic", d: ["02037"] },
        "02185": { name: "North Slope", d: ["02037"] },
        "02180": { name: "Nome", d: ["02038"] },
        "02050": { name: "Bethel", d: ["02039"] },
        "02158": { name: "Kusilvak", d: ["02039"] },
        "02013": { name: "Aleutians East", d: ["02040"] },
        "02016": { name: "Aleutians West", d: ["02040"] },
        "02060": { name: "Bristol Bay", d: ["02040"] },
        "02070": { name: "Dillingham", d: ["02040"] },
        "02164": { name: "Lake and Peninsula", d: ["02040"] }
      };

      function applyConditionalFixes(dataset, year) {
        if (!dataset) return dataset;
        const yearNum = parseInt(year, 10);

        // Shannon County, SD --> Oglala Lakota
        if (yearNum < 2016) {
          dataset.forEach(c => {
            if (c.fips === "46113") {
              c.fips = "46102";
            }
          });
        }

        // synthesize modern Alaska boroughs
        // basically a rough guess to get them working in the map
        if (yearNum < 2020) {
          const akDistricts = {};
          dataset.forEach(c => {
            if (c.state_po === "AK" && String(c.year) === String(year)) {
              akDistricts[String(c.fips).padStart(5, '0')] = c;
            }
          });

          const newBoroughs = [];
          Object.keys(akBoroughMap).forEach(bFips => {
            const bInfo = akBoroughMap[bFips];
            let tDem = 0, tRep = 0, tOth = 0, tAll = 0;
            bInfo.d.forEach(distFips => {
              const dData = akDistricts[distFips];
              if (dData) {
                tDem += dData.votes_dem || 0;
                tRep += dData.votes_rep || 0;
                tOth += dData.votes_other || 0;
                tAll += dData.votes_all || 0;
              }
            });
            if (tAll > 0) {
              newBoroughs.push({
                fips: bFips, county_name: bInfo.name, state_po: "AK", year: String(year),
                votes_dem: tDem, votes_rep: tRep, votes_other: tOth, votes_all: tAll
              });
            }
          });

          // remove old legislative districts and merge the synthesized boroughs
          dataset = dataset.filter(c => !(c.state_po === "AK" && String(c.fips).startsWith("02") && c.county_name.includes("DISTRICT")));
          dataset.push(...newBoroughs);
        }

        return dataset;
      }

      raw = applyConditionalFixes(raw, CURRENT_YEAR);
      rawHistorical = applyConditionalFixes(rawHistorical, HISTORICAL_YEAR);

      // cache the final processed arrays directly
      _countyMapCache.current[CURRENT_YEAR] = raw;
      _countyMapCache.historical[HISTORICAL_YEAR] = rawHistorical;
      _countyMapCache.us = usData;
    }

    // assign raw references directly
    countyResultsRaw = _countyMapCache.current[CURRENT_YEAR];
    countyResultsHistoricalRaw = _countyMapCache.historical[HISTORICAL_YEAR];
    us = _countyMapCache.us;

    // pre-process historical dataset
    const baseHistoricalMap = {};
    for (let i = 0, len = countyResultsHistoricalRaw.length; i < len; i++) {
      const c = countyResultsHistoricalRaw[i];
      if (c.year === HISTORICAL_YEAR) {
        baseHistoricalMap[c.fips] = c;
      }
    }

    // pre-process current dataset
    const baseCurrentMap = {};
    const stateBase = {};
    let nationalTotalVotes = 0;

    for (let i = 0, len = countyResultsRaw.length; i < len; i++) {
      const c = countyResultsRaw[i];
      if (c.year === CURRENT_YEAR) {
        baseCurrentMap[c.fips] = c;
        const st = c.state_po;
        if (!stateBase[st]) stateBase[st] = { dem: 0, rep: 0, other: 0, all: 0 };
        stateBase[st].dem += (c.votes_dem || 0);
        stateBase[st].rep += (c.votes_rep || 0);
        stateBase[st].other += (c.votes_other || 0);
        stateBase[st].all += (c.votes_all || 0);
        nationalTotalVotes += (c.votes_all || 0);
      }
    }

    const candsInfo = PROPS.CANDIDATES;
    const activeCandidates = electionData.final_overall_results.map(r => r.candidate);
    const topCands = [...electionData.final_overall_results].sort((a, b) => b.popular_votes - a.popular_votes);
    if (topCands.length < 2) throw new Error("Could not find two main candidates.");

    let demCandId = topCands[0].candidate, repCandId = topCands[1].candidate;

    const cand0Data = electionData.candidate_json.find(c => c.pk === demCandId)?.fields || {};
    const cand1Data = electionData.candidate_json.find(c => c.pk === repCandId)?.fields || {};
    const party0 = (cand0Data.party || "").toLowerCase();
    const party1 = (cand1Data.party || "").toLowerCase();

    const is0Dem = party0.includes("democrat");
    const is1Dem = party1.includes("democrat");
    const is0Rep = party0.includes("republican");
    const is1Rep = party1.includes("republican");

    if ((is0Dem && is1Rep) || (is1Dem && is0Rep)) {
      if (is1Dem) {
        demCandId = topCands[1].candidate;
        repCandId = topCands[0].candidate;
      }
    } else {
      const stateNY = electionData.final_state_results.find(s => s.abbr === "NY");
      const stateTX = electionData.final_state_results.find(s => s.abbr === "TX");
      if (stateNY && stateTX && (stateTX.result.find(r => r.candidate === demCandId)?.percent || 0) > (stateNY.result.find(r => r.candidate === demCandId)?.percent || 0)) {
        repCandId = topCands[0].candidate; demCandId = topCands[1].candidate;
      }
    }

    const demName = candsInfo.get(String(demCandId))?.last_name || "Democrat";
    const repName = candsInfo.get(String(repCandId))?.last_name || "Republican";
    const demColor = candsInfo.get(String(demCandId))?.color_hex || "#0000ff";
    const repColor = candsInfo.get(String(repCandId))?.color_hex || "#ff0000";

    const stateSwings = {};
    electionData.final_state_results.forEach(f => {
      const base = stateBase[f.abbr];
      const swings = {};
      f.result.forEach(r => {
        let basePct = 0;
        if (base && base.all > 0) {
          if (r.candidate === demCandId) basePct = base.dem / base.all;
          else if (r.candidate === repCandId) basePct = base.rep / base.all;
          else basePct = (base.other / base.all) / Math.max(1, activeCandidates.length - 2);
        }
        swings[r.candidate] = (r.percent || 0) - basePct;
      });
      stateSwings[f.abbr] = swings;
    });

    const colorInterpolators = {};
    activeCandidates.forEach(candId => {
      colorInterpolators[candId] = d3.interpolateRgb("#ffffff", candsInfo.get(String(candId))?.color_hex || "#888888");
    });

    const usCounties = topojson.feature(us, us.objects.counties).features;
    const geomFips = us.objects.counties.geometries.map(g => String(g.id).padStart(5, '0'));
    const fipsToGeomIdx = {};
    geomFips.forEach((f, i) => fipsToGeomIdx[f] = i);
    const neighborData = topojson.neighbors(us.objects.counties.geometries);

    const path = d3.geoPath();
    let maxMarginVotes = 0;
    const densityScale = d3.scaleLog().domain([1000, 200000]).range([0, 1]).clamp(true);

    // caching pass
    const unnormalizedCounties = {};
    const simStateVotes = {};

    // target percentages straight from the game results
    const targetStatePct = {};
    electionData.final_state_results.forEach(f => {
      targetStatePct[f.abbr] = {};
      f.result.forEach(r => {
        targetStatePct[f.abbr][r.candidate] = r.percent || 0;
      });
    });

    // map third party candidates to game candidates using their names
    const tpCandidatesInGame = activeCandidates.filter(id => id !== demCandId && id !== repCandId);
    const tpMapping = {};
    if (window.MW_SHUFFLER_DATA) {
      const tpc = window.MW_SHUFFLER_DATA.tpCands ? window.MW_SHUFFLER_DATA.tpCands[CURRENT_YEAR] : null;
      if (tpc && Array.isArray(tpc)) {
        tpCandidatesInGame.forEach(candId => {
          const cInfo = candsInfo.get(String(candId)) || {};
          const lName = (cInfo.last_name || "").toLowerCase();
          const fName = (cInfo.first_name || "").toLowerCase();
          const party = (cInfo.party || "").toLowerCase();

          // find the closest string match inside the shuffler metadata names
          const idx = tpc.findIndex(name => {
            const n = name.toLowerCase();
            return n.includes(lName) || lName.includes(n) || n.includes(fName) || party.includes(n);
          });
          if (idx !== -1) {
            tpMapping[candId] = idx;
          }
        });
      }
    }

    // calculate raw swung baseline and accumulate simulated state totals
    const swingRand = createElectionRng(
      electionData.election_id || "unknown",
      CURRENT_YEAR,
      activeCandidates
    );

    const SPATIAL_EIGEN_WEIGHT = 0.030;
    const SPATIAL_NOISE_WEIGHT = 0.022;
    const TP_AFFINITY_SHARPNESS = 1.5;
    const ODDS_GAIN = 2.2;
    const TURNOUT_ELASTICITY = 0.08;

    const centroidByFips = {};
    usCounties.forEach(d => {
      d.fips = String(d.id).padStart(5, '0');
      const c = path.centroid(d);
      if (isFinite(c[0]) && isFinite(c[1])) centroidByFips[d.fips] = [c[0], c[1]];
    });

    const elId = electionData.election_id || (electionData.election && electionData.election.id) || "election";
    const simSig = `${elId}|${CURRENT_YEAR}|${HISTORICAL_YEAR}|${activeCandidates.join(',')}|${demCandId}:${repCandId}|` +
      (electionData.final_overall_results ? electionData.final_overall_results.map(r => `${r.candidate}:${r.popular_votes}`).join(',') : '');

    let fipsResults = {};
    const fipsMultipliers = _fipsMultipliers;

    if (_simCache.signature === simSig && _simCache.data) {
      const cached = _simCache.data;
      fipsResults = cached.fipsResults;
      maxMarginVotes = cached.maxMarginVotes;
      nationalTotalVotes = cached.nationalTotalVotes;
      usCounties.forEach(d => {
        const p = cached.projByFips[d.fips];
        if (p) {
          d.proj = p;
          d.centroid = cached.centroidsByFips[d.fips] || null;
          d.baseR = cached.baseRByFips[d.fips] || 0;
        }
      });
    } else {
      const modeledFips = [];
      usCounties.forEach(d => { if (baseCurrentMap[d.fips]) modeledFips.push(d.fips); });

      let countyAdjacency = _spatialGraphCache.adjacencyByFips;
      if (!countyAdjacency) {
        countyAdjacency = buildCountyAdjacency(geomFips, neighborData, centroidByFips, modeledFips, 6);
        _spatialGraphCache.adjacencyByFips = countyAdjacency;
      }

      // tier 1: national swing
      let natNum = 0, natDen = 0;
      Object.keys(stateBase).forEach(st => {
        const base = stateBase[st];
        if (!base || base.all <= 0) return;
        natNum += (((targetStatePct[st] || {})[demCandId] || 0) - base.dem / base.all) * base.all;
        natDen += base.all;
      });
      const nationalSwing = natDen > 0 ? natNum / natDen : 0;

      // tier 2: census division swing
      const divisionSwing = {};
      Object.keys(stateBase).forEach(st => {
        const div = getDivision(st);
        const base = stateBase[st];
        if (!divisionSwing[div]) divisionSwing[div] = { num: 0, den: 0 };
        if (!base || base.all <= 0) return;
        divisionSwing[div].num += (((targetStatePct[st] || {})[demCandId] || 0) - base.dem / base.all) * base.all;
        divisionSwing[div].den += base.all;
      });
      Object.keys(divisionSwing).forEach(div => {
        divisionSwing[div] = divisionSwing[div].den > 0 ? divisionSwing[div].num / divisionSwing[div].den : 0;
      });

      // tier 3 + 4: per state spatial structure
      const stateSwingTotal = {};
      const countySwingPlan = {};

      Object.keys(stateBase).forEach(st => {
        const base = stateBase[st];
        if (!base || base.all <= 0) return;

        const target = targetStatePct[st] || {};
        const stateSwing = (target[demCandId] || 0) - base.dem / base.all;
        stateSwingTotal[st] = stateSwing;

        const stFips = modeledFips.filter(f => baseCurrentMap[f].state_po === st);
        if (stFips.length === 0) return;

        const localPos = {};
        stFips.forEach((f, i) => { localPos[f] = i; });
        const localAdj = stFips.map(f =>
          (countyAdjacency[f] || [])
            .filter(n => localPos[n] !== undefined)
            .map(n => localPos[n])
        );

        let eigen = _spatialGraphCache.eigenvectorsByState[st];
        if (!eigen) {
          eigen = standardise(leadingSpatialEigenvector(localAdj, stFips.length));
          _spatialGraphCache.eigenvectorsByState[st] = eigen;
        }

        const noise = standardise(
          diffuseNoise(stFips.map(() => randnHeavy(swingRand)), localAdj, 3, 0.62)
        );

        const tpField = {};
        tpCandidatesInGame.forEach(cid => {
          tpField[cid] = standardise(
            diffuseNoise(stFips.map(() => randnHeavy(swingRand)), localAdj, 3, 0.62)
          );
        });

        const swingDir = stateSwing >= 0 ? 1 : -1;
        const waveScale = 0.45 + 0.55 * Math.min(1, Math.abs(stateSwing) / 0.10);
        const devCap = Math.min(0.06, Math.abs(stateSwing) * 0.5 + 0.008);

        stFips.forEach((fips, i) => {
          const c = baseCurrentMap[fips];
          const baseDem = c.votes_dem || 0;
          const baseRep = c.votes_rep || 0;
          const baseOth = c.votes_other || 0;
          const twoParty = baseDem + baseRep;
          const baseDem2p = twoParty > 0 ? baseDem / twoParty : 0.5;
          const baseAll = Math.max(1, c.votes_all || 1);

          const popFactor = 0.60 + 0.80 * Math.exp(-baseAll / 250000);
          const purityFactor = 1 - 0.45 * (Math.abs(baseDem2p - 0.5) * 2);

          let dev = waveScale * popFactor * purityFactor * (
            SPATIAL_EIGEN_WEIGHT * eigen[i] * swingDir +
            SPATIAL_NOISE_WEIGHT * noise[i]
          );
          dev = clampVal(dev, -devCap, devCap);

          let tpAff = null;
          if (tpCandidatesInGame.length > 0) {
            const w = tpCandidatesInGame.map(cid => Math.exp(TP_AFFINITY_SHARPNESS * tpField[cid][i]));
            const wsum = w.reduce((a, b) => a + b, 0) || 1;
            tpAff = {};
            tpCandidatesInGame.forEach((cid, k) => { tpAff[cid] = w[k] / wsum; });
          }

          countySwingPlan[fips] = {
            st: st,
            baseDem: baseDem,
            baseRep: baseRep,
            baseOth: baseOth,
            baseAll: baseAll,
            baseDem2p: baseDem2p,
            baseOthShare: baseOth / baseAll,
            dev: dev,
            noise: noise[i],
            tpAff: tpAff
          };
        });
      });

      // apply the swing, county by county
      usCounties.forEach(d => {
        const c = baseCurrentMap[d.fips];
        if (!c) return;

        const plan = countySwingPlan[d.fips];
        const st = plan ? plan.st : c.state_po;
        const target = targetStatePct[st] || {};
        const stBase = stateBase[st] || { dem: 0, rep: 0, other: 0, all: 0 };

        const tgtDem = target[demCandId] || 0;
        const tgtRep = target[repCandId] || 0;

        if (!simStateVotes[st]) simStateVotes[st] = { total: 0 };

        let countyResults;
        let total;

        if (!plan) {
          total = Math.max(1, c.votes_all || 1);
          countyResults = activeCandidates.map(candId => {
            const baseVotes = candId === demCandId ? (c.votes_dem || 0)
              : candId === repCandId ? (c.votes_rep || 0)
                : (c.votes_other || 0) / Math.max(1, tpCandidatesInGame.length);
            return { id: candId, pct: baseVotes / total, votes: baseVotes, baseVotes: baseVotes };
          });
          const s = countyResults.reduce((a, x) => a + x.pct, 0) || 1;
          countyResults.forEach(x => { x.pct /= s; x.votes = x.pct * total; });
        } else {
          const baseTwoParty = stBase.dem + stBase.rep;
          const baseStateDem2p = baseTwoParty > 0 ? stBase.dem / baseTwoParty : 0.5;
          const tgtTwoParty = tgtDem + tgtRep;
          const tgtStateDem2p = tgtTwoParty > 0 ? tgtDem / tgtTwoParty : baseStateDem2p;
          const stateDelta2p = tgtStateDem2p - baseStateDem2p;

          const baseOdds = plan.baseDem2p / Math.max(1e-6, 1 - plan.baseDem2p);
          const countyShift = stateDelta2p + plan.dev;
          const newOdds = baseOdds * Math.exp(ODDS_GAIN * clampVal(countyShift, -1.2, 1.2));
          const dem2pNew = clampVal(newOdds / (1 + newOdds), 0.0005, 0.9995);

          let tpShare = 0;
          if (tpCandidatesInGame.length > 0) {
            const baseStateOthShare = stBase.all > 0 ? stBase.other / stBase.all : 0;
            const tgtTpShare = Math.max(0, 1 - tgtDem - tgtRep);
            const ratio = baseStateOthShare > 0 ? tgtTpShare / baseStateOthShare : 1;
            tpShare = clampVal(plan.baseOthShare * ratio * (1 + 0.35 * plan.noise), 0, 0.9);
          }

          const competitiveness = clampVal(Math.abs(stateDelta2p) / 0.08, 0, 1);
          const turnoutAdj = 1
            + TURNOUT_ELASTICITY * competitiveness * (0.5 + 0.5 * clampVal(Math.abs(plan.dev) / 0.03, 0, 1))
            + 0.02 * plan.noise;
          total = Math.max(1, Math.round(plan.baseAll * turnoutAdj));

          const twoPartyShare = 1 - tpShare;
          countyResults = activeCandidates.map(candId => {
            if (candId === demCandId) {
              const pct = dem2pNew * twoPartyShare;
              return { id: candId, pct: pct, votes: pct * total, baseVotes: plan.baseDem };
            }
            if (candId === repCandId) {
              const pct = (1 - dem2pNew) * twoPartyShare;
              return { id: candId, pct: pct, votes: pct * total, baseVotes: plan.baseRep };
            }
            const share = (plan.tpAff && plan.tpAff[candId] !== undefined)
              ? plan.tpAff[candId]
              : (1 / Math.max(1, tpCandidatesInGame.length));
            const pct = tpShare * share;
            return { id: candId, pct: pct, votes: pct * total, baseVotes: plan.baseOth * share };
          });
        }

        unnormalizedCounties[d.fips] = { results: countyResults, total: total, state_po: st };

        simStateVotes[st].total += total;
        countyResults.forEach(cr => {
          simStateVotes[st][cr.id] = (simStateVotes[st][cr.id] || 0) + cr.votes;
        });
      });

      // statewide reconciliation
      const stateCountyLists = {};
      usCounties.forEach(d => {
        const unnorm = unnormalizedCounties[d.fips];
        if (!unnorm) return;
        const st = unnorm.state_po;
        if (!stateCountyLists[st]) stateCountyLists[st] = [];
        stateCountyLists[st].push(unnorm);
      });

      Object.keys(stateCountyLists).forEach(st => {
        const rows = stateCountyLists[st];
        const targetPcts = targetStatePct[st] || {};
        const grandTotal = rows.reduce((sum, r) => sum + r.total, 0);
        if (grandTotal <= 0) return;

        const candIds = [];
        rows.forEach(r => r.results.forEach(cr => { if (!candIds.includes(cr.id)) candIds.push(cr.id); }));
        const anyTarget = candIds.some(cid => (targetPcts[cid] || 0) > 0);
        if (!anyTarget) return;

        candIds.forEach(cid => {
          const want = (targetPcts[cid] || 0) * grandTotal;
          let have = 0;
          rows.forEach(r => r.results.forEach(cr => { if (cr.id === cid) have += cr.votes; }));

          if (want <= 0) {
            rows.forEach(r => r.results.forEach(cr => { if (cr.id === cid) cr.votes = 0; }));
            return;
          }

          if (have <= 0) {
            rows.forEach(r => {
              const rTot = r.results.reduce((a, cr) => a + cr.votes, 0);
              r.results.forEach(cr => { if (cr.id === cid) cr.votes = rTot * 0.01; });
            });
            have = rows.reduce((a, r) => a + r.results
              .filter(cr => cr.id === cid)
              .reduce((x, cr) => x + cr.votes, 0), 0);
            if (have <= 0) return;
          }

          const factor = want / have;
          rows.forEach(r => r.results.forEach(cr => { if (cr.id === cid) cr.votes *= factor; }));
        });
      });

      const projByFips = {};
      const centroidsByFips = {};
      const baseRByFips = {};

      usCounties.forEach(d => {
        const c = baseCurrentMap[d.fips];
        const unnorm = unnormalizedCounties[d.fips];
        if (!c || !unnorm) return;

        const normTotal = unnorm.results.reduce((sum, cr) => sum + cr.votes, 0);
        let finalResults;
        if (normTotal > 0) {
          finalResults = unnorm.results.map(cr => {
            const finalPct = cr.votes / normTotal;
            return {
              id: cr.id,
              pct: finalPct,
              votes: Math.round(finalPct * unnorm.total),
              baseVotes: cr.baseVotes
            };
          });
        } else {
          finalResults = unnorm.results.map(cr => ({ ...cr, votes: Math.round(cr.votes) }));
        }

        let irlWinner = finalResults.reduce((prev, current) => (prev.baseVotes > current.baseVotes) ? prev : current);
        finalResults.sort((a, b) => b.pct - a.pct);

        const winner = finalResults[0];
        const flipped = irlWinner.id !== winner.id;
        const marginPct = winner.pct - (finalResults.length > 1 ? finalResults[1].pct : 0);
        const marginVotesEst = winner.votes - (finalResults.length > 1 ? finalResults[1].votes : 0);

        if (marginVotesEst > maxMarginVotes) maxMarginVotes = marginVotesEst;

        const candColor = candsInfo.get(String(winner.id))?.color_hex || "#888";
        const dens = densityScale(unnorm.total);
        const colorWeight = 0.35 + 0.65 * Math.min(1, marginPct * 3.0);
        const maxDensityColor = d3.interpolateRgb("#555555", candColor)(colorWeight);
        const minDensityColor = d3.interpolateRgb("#ffffff", candColor)(colorWeight * 0.4);
        const densityColor = d3.interpolateRgb(minDensityColor, maxDensityColor)(dens);

        const cHistorical = baseHistoricalMap[d.fips];
        let shiftHtml = "";
        let colorShift = "#ccc";

        if (cHistorical && cHistorical.votes_all > 0) {
          let histDemPct = (cHistorical.votes_dem || 0) / cHistorical.votes_all;
          let histRepPct = (cHistorical.votes_rep || 0) / cHistorical.votes_all;
          let histMargin = histDemPct - histRepPct;

          let simDemPct = 0, simRepPct = 0;
          finalResults.forEach(r => {
            if (r.id === demCandId) simDemPct = r.pct;
            if (r.id === repCandId) simRepPct = r.pct;
          });
          let simMargin = simDemPct - simRepPct;

          let shift = simMargin - histMargin;
          let shiftIntensity = Math.min(Math.abs(shift) * 3, 1);

          if (shift > 0) {
            colorShift = d3.interpolateRgb("#ffffff", demColor)(shiftIntensity);
            shiftHtml = `<div style="color:#99ccff; font-size:12px; margin-top:2px;"><i>Shift: ${demName} +${(shift * 100).toFixed(1)}%</i></div>`;
          } else {
            colorShift = d3.interpolateRgb("#ffffff", repColor)(shiftIntensity);
            shiftHtml = `<div style="color:#ff9999; font-size:12px; margin-top:2px;"><i>Shift: ${repName} +${(Math.abs(shift) * 100).toFixed(1)}%</i></div>`;
          }
        } else {
          shiftHtml = `<div style="color:#aaa; font-size:12px; margin-top:2px;"><i>No ${HISTORICAL_YEAR} data available</i></div>`;
        }

        d.proj = {
          name: c.county_name, state: c.state_po, results: finalResults, totalVotes: unnorm.total, marginVotes: marginVotesEst,
          winnerId: winner.id,
          colorChoro: colorInterpolators[winner.id](Math.sqrt(marginPct)),
          colorShare: colorInterpolators[winner.id](winner.pct),
          colorBinary: candColor,
          colorDensity: densityColor,
          colorFlipped: flipped ? candColor : "#ececec",
          colorShift: colorShift,
          winText: `${candsInfo.get(String(winner.id))?.last_name} +${(marginPct * 100).toFixed(1)}% (${marginVotesEst.toLocaleString()} votes)`
        };

        d.proj.tooltipHtml = `<strong style="font-size:16px">${d.proj.name}, ${d.proj.state}</strong><br><div style="font-size:12px; color:#bbb; margin-top:-2px; margin-bottom:8px;">Total votes: ${unnorm.total.toLocaleString()}</div>` +
          finalResults.slice(0, 3).map(r =>
            `<div style="display:flex; align-items:center; margin-bottom: 4px;">
                            <span style="display:inline-block; width:12px; height:12px; background-color:${candsInfo.get(String(r.id))?.color_hex || '#888'}; margin-right:8px; border: 1px solid #aaa;"></span>
                            <span style="font-weight:bold;">${candsInfo.get(String(r.id))?.last_name}: ${(r.pct * 100).toFixed(1)}%</span>
                            <span style="color:#ccc; font-size:12px; margin-left:6px;">(${r.votes.toLocaleString()})</span>
                        </div>`).join('') +
          `<hr style="margin:6px 0; border:0; border-top:1px solid #777;"><div style="color:#ddd; font-size:13px; margin-top:4px;"><i>Margin: ${d.proj.winText}</i></div>` +
          (flipped ? `<div style="color:#ffb2b2; font-size:12px; margin-top:2px;"><i>Flipped from ${candsInfo.get(String(irlWinner.id))?.last_name}</i></div>` : `<div style="color:#b2ffb2; font-size:12px; margin-top:2px;"><i>Held by ${candsInfo.get(String(winner.id))?.last_name}</i></div>`) +
          shiftHtml;

        const cent = path.centroid(d);
        d.centroid = (isFinite(cent[0]) && isFinite(cent[1]) && (cent[0] !== 0 || cent[1] !== 0)) ? cent : null;

        const curDem = finalResults.find(r => r.id === demCandId)?.votes || 0;
        const curRep = finalResults.find(r => r.id === repCandId)?.votes || 0;
        const curOth = finalResults.filter(r => r.id !== demCandId && r.id !== repCandId).reduce((sum, r) => sum + r.votes, 0);

        const finalTPResults = finalResults.filter(r => r.id !== demCandId && r.id !== repCandId);
        const totalTPCountyVotes = finalTPResults.reduce((sum, r) => sum + r.votes, 0);
        const tpShares = {};
        if (totalTPCountyVotes > 0) {
          finalTPResults.forEach(r => {
            tpShares[r.id] = r.votes / totalTPCountyVotes;
          });
        } else if (tpCandidatesInGame.length > 0) {
          tpCandidatesInGame.forEach(candId => {
            tpShares[candId] = 1 / tpCandidatesInGame.length;
          });
        }

        fipsResults[d.fips] = {
          state_po: c.state_po,
          baseDem: c.votes_dem || 0,
          baseRep: c.votes_rep || 0,
          baseOth: c.votes_other || 0,
          curDem: curDem,
          curRep: curRep,
          curOth: curOth,
          tpShares: tpShares
        };

        projByFips[d.fips] = d.proj;
        centroidsByFips[d.fips] = d.centroid;
      });

      const radiusScaleInit = d3.scaleSqrt().domain([0, maxMarginVotes]).range([0, 35]);
      usCounties.forEach(d => {
        if (d.proj && d.centroid) {
          d.baseR = radiusScaleInit(d.proj.marginVotes);
          baseRByFips[d.fips] = d.baseR;
        }
      });

      _simCache.signature = simSig;
      _simCache.data = {
        fipsResults,
        maxMarginVotes,
        nationalTotalVotes,
        projByFips,
        centroidsByFips,
        baseRByFips
      };
    }
    const radiusScale = d3.scaleSqrt().domain([0, maxMarginVotes]).range([0, 35]);

    usCounties.forEach(d => { if (d.proj && d.centroid) d.baseR = radiusScale(d.proj.marginVotes); });

    // map setup
    const svg = d3.select("#county_svg");
    const g = svg.append("g").attr("id", "county_map_g");
    let currentZoomK = 1;
    let currentMode = "choropleth";

    svg.on("contextmenu", (e) => e.preventDefault());

    let tooltip = d3.select("#county_tooltip");
    if (tooltip.empty()) tooltip = d3.select("body").append("div").attr("id", "county_tooltip").attr("style", "position:absolute; background:rgba(0,0,0,0.9); color:#fff; padding:12px; border-radius:6px; pointer-events:none; display:none; font-size:14px; font-family:sans-serif; z-index:999999; white-space:nowrap; border:1px solid #666; box-shadow:0px 4px 8px rgba(0,0,0,0.5);");

    const highlightPath = g.append("path").attr("id", "county-highlight").attr("fill", "none").attr("stroke", "#000").attr("stroke-width", "1.5").attr("vector-effect", "non-scaling-stroke").style("pointer-events", "none").style("display", "none");

    // redraw the states special logic
    let customStates = _customStatesCache.states;
    let countyToCustom = _customStatesCache.countyToCustom;
    let activeRS = Object.keys(customStates)[0] || null;
    let rsCounter = _customStatesCache.counter || 1;
    let isPainting = false;
    let allocatedEVs = 0;
    let activePaintColor = "#aaa";
    let rsStateCentroids = {};

    function recalcRSStats() {
      Object.values(customStates).forEach(s => { s.tVotes = 0; s.cands = {}; s.ev = 0; });

      const stateCentroids = {};
      let totalPaintedVotes = 0;

      usCounties.forEach(c => {
        const sid = countyToCustom[c.fips];
        if (!sid) return;

        // tally votes if the custom state and project data are valid
        if (customStates[sid] && c.proj) {
          customStates[sid].tVotes += c.proj.totalVotes;
          c.proj.results.forEach(r => {
            customStates[sid].cands[r.id] = (customStates[sid].cands[r.id] || 0) + r.votes;
          });
        }

        // tally coordinate weights for dynamic label centroids
        if (c.centroid) {
          if (!stateCentroids[sid]) {
            stateCentroids[sid] = { x: 0, y: 0, w: 0 };
          }
          const w = c.proj ? c.proj.totalVotes : 1;
          stateCentroids[sid].x += c.centroid[0] * w;
          stateCentroids[sid].y += c.centroid[1] * w;
          stateCentroids[sid].w += w;
        }
      });

      rsStateCentroids = stateCentroids;

      Object.values(customStates).forEach(s => {
        totalPaintedVotes += s.tVotes;
        if (s.tVotes === 0) {
          s.color = "#888"; s.marginText = "Empty"; s.winName = ""; s.winnerId = null;
        } else {
          const arr = Object.keys(s.cands).map(id => ({ id, v: s.cands[id], pct: s.cands[id] / s.tVotes })).sort((a, b) => b.v - a.v);
          const margin = arr[0].pct - (arr[1] ? arr[1].pct : 0);
          s.color = colorInterpolators[arr[0].id](Math.min(margin * 1.5, 1));
          s.winName = candsInfo.get(String(arr[0].id))?.last_name || "Win";
          s.winnerId = arr[0].id;
          s.marginText = `+${(margin * 100).toFixed(1)}%`;
        }
      });

      // EV apportionment
      allocatedEVs = 0;
      let totalAllocated = 0;
      const stateRemainders = [];
      const realStateEVs = {};
      electionData.states_json.forEach(s => {
        realStateEVs["rs_" + s.fields.abbr] = s.fields.electoral_votes;
      });

      Object.values(customStates).forEach(s => {
        if (s.tVotes === 0) { s.ev = 0; return; }

        if (realStateEVs[s.id] !== undefined) {
          s.ev = realStateEVs[s.id];
          totalAllocated += s.ev;
        } else {
          const exactEV = (s.tVotes / nationalTotalVotes) * 538;
          s.ev = Math.floor(exactEV);
          totalAllocated += s.ev;
          stateRemainders.push({ id: s.id, remainder: exactEV - s.ev });
        }
      });

      stateRemainders.sort((a, b) => b.remainder - a.remainder);
      let targetTotalEVs = Math.min(538, Math.round((totalPaintedVotes / nationalTotalVotes) * 538));
      let remainingToDistribute = targetTotalEVs - totalAllocated;
      for (let i = 0; i < remainingToDistribute && i < stateRemainders.length; i++) {
        customStates[stateRemainders[i].id].ev += 1;
      }
      Object.values(customStates).forEach(s => { allocatedEVs += s.ev; });

      const evTracker = document.getElementById("rs_ev_tracker");
      if (evTracker) evTracker.innerText = `${allocatedEVs} / 538 EV`;

      // labels
      const labelData = Object.values(customStates).map(s => {
        const cen = stateCentroids[s.id];
        return { ...s, cx: cen ? cen.x / cen.w : null, cy: cen ? cen.y / cen.w : null };
      }).filter(s => s.cx !== null);

      const lblSel = customLabelsG.selectAll("g.rs-label").data(labelData, d => d.id);
      lblSel.exit().remove();
      const lblEnter = lblSel.enter().append("g").attr("class", "rs-label");
      lblEnter.append("text").attr("class", "rs-lbl-name").attr("text-anchor", "middle").attr("dy", "-0.2em")
        .style("font-family", "Arial, sans-serif").style("font-weight", "bold").style("fill", "#000")
        .style("paint-order", "stroke").style("stroke", "#fff").style("stroke-width", "3px").style("stroke-linejoin", "round");
      lblEnter.append("text").attr("class", "rs-lbl-ev").attr("text-anchor", "middle").attr("dy", "0.9em")
        .style("font-family", "Arial, sans-serif").style("fill", "#000")
        .style("paint-order", "stroke").style("stroke", "#fff").style("stroke-width", "2px").style("stroke-linejoin", "round");

      const lblMerged = lblSel.merge(lblEnter);
      lblMerged.attr("transform", d => `translate(${d.cx},${d.cy})`);
      lblMerged.select(".rs-lbl-name").text(d => d.name).style("font-size", `${Math.max(4, 11 / Math.sqrt(currentZoomK))}px`);
      lblMerged.select(".rs-lbl-ev").text(d => d.ev > 0 ? `${d.ev} EV` : "").style("font-size", `${Math.max(3, 9 / Math.sqrt(currentZoomK))}px`);

      updateRSResults();
    }

    function recalcRSBorders() {
      const mesh = topojson.mesh(us, us.objects.counties, (a, b) => {
        const cA = countyToCustom[String(a.id).padStart(5, '0')];
        const cB = countyToCustom[String(b.id).padStart(5, '0')];
        return cA !== cB;
      });
      d3.select("#custom-borders-path").datum(mesh).attr("d", path);
    }

    function recalcAllRS() {
      recalcRSStats();
      recalcRSBorders();
    }

    function renderRSPanel() {
      const list = document.getElementById("redraw_list");
      if (!list) return;

      const fragment = document.createDocumentFragment();
      const existing = new Map([...list.querySelectorAll("[data-rs-id]")].map(el => [el.dataset.rsId, el]));

      const sortMode = document.getElementById("rs_sort_mode")?.value || "id";
      let statesArr = Object.values(customStates);

      if (sortMode === "name") {
        statesArr.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortMode === "ev") {
        statesArr.sort((a, b) => b.ev - a.ev);
      } else {
        statesArr.sort((a, b) => (parseInt(a.id.replace('rs_', '')) || 0) - (parseInt(b.id.replace('rs_', '')) || 0));
      }

      statesArr.forEach(s => {
        let div = existing.get(s.id);
        if (!div) {
          div = document.createElement("div");
          div.dataset.rsId = s.id;
          div.style.cssText = `display:flex; align-items:center; padding:6px; margin-bottom:4px; border:1px solid #ddd; background:#fff; cursor:pointer; border-radius:4px; font-size:12px;`;
          div.innerHTML = `
						<div class="rs-color-dot" style="width:14px; height:14px; border-radius:50%; border:1px solid #777; margin-right:8px; flex-shrink:0;"></div>
						<div style="flex:1; min-width:0;">
							<input type="text" class="rs-name-input" style="width:90px; font-size:11px; border:1px solid #ccc; background:transparent; font-weight:bold;">
							<div class="rs-ev-label" style="font-size:10px; color:#555;"></div>
						</div>
						<button data-rs-del="${s.id}" style="border:none; background:transparent; color:red; cursor:pointer; font-weight:bold; padding:2px 6px;">×</button>`;

          div.querySelector(".rs-name-input").addEventListener("input", (e) => s.name = e.target.value);
          div.onclick = () => { activeRS = s.id; renderRSPanel(); };
        } else {
          existing.delete(s.id);
        }

        // update border color, background, and other styles
        div.style.borderColor = activeRS === s.id ? '#000' : '#ddd';
        div.style.background = activeRS === s.id ? '#eef5ff' : '#fff';
        div.querySelector(".rs-color-dot").style.background = s.color;
        div.querySelector(".rs-ev-label").textContent = `${s.ev} EV | ${s.winName} ${s.marginText}`;
        div.querySelector(".rs-name-input").value = s.name;

        fragment.appendChild(div);
      });

      existing.forEach(el => el.remove());
      list.appendChild(fragment);
    }

    function updateRSResults() {
      const panel = document.getElementById("rs_results_panel");
      if (!panel || Object.keys(customStates).length === 0) { if (panel) panel.style.display = "none"; return; }

      // tally EVs per candidate
      const evTotals = {};
      Object.values(customStates).forEach(s => {
        if (!s.winnerId || s.ev === 0) return;
        evTotals[s.winnerId] = (evTotals[s.winnerId] || 0) + s.ev;
      });

      const sorted = Object.entries(evTotals).sort((a, b) => b[1] - a[1]);
      const winner270 = sorted.find(([, ev]) => ev >= 270);

      let html = `<div style="font-weight:bold; margin-bottom:4px; color:#333;">Electoral Result</div>`;
      sorted.forEach(([candId, ev]) => {
        const info = candsInfo.get(String(candId));
        const isWinner = winner270 && winner270[0] === candId;
        html += `<div style="display:flex; align-items:center; margin-bottom:3px;">
					<span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${info?.color_hex || '#888'}; margin-right:6px; border:1px solid #777;"></span>
					<span style="flex:1; font-weight:${isWinner ? 'bold' : 'normal'};">${info?.last_name || candId}</span>
					<span style="font-weight:bold; color:${isWinner ? '#007700' : '#333'};">${ev} EV ${isWinner ? '✓ WINS' : ''}</span>
				</div>`;
      });

      const unallocated = 538 - Object.values(evTotals).reduce((a, b) => a + b, 0);
      if (unallocated > 0) html += `<div style="color:#999; margin-top:2px;">Unallocated: ${unallocated} EV</div>`;

      panel.innerHTML = html;
      panel.style.display = "block";
    }

    const deleteRS = (id) => {
      delete customStates[id];
      if (activeRS === id) activeRS = Object.keys(customStates)[0] || null;
      Object.keys(countyToCustom).forEach(fips => { if (countyToCustom[fips] === id) delete countyToCustom[fips]; });
      refreshMapFills();
      renderRSPanel();
    };

    const redrawList = document.getElementById("redraw_list");
    if (redrawList) {
      redrawList.addEventListener("click", e => {
        const delBtn = e.target.closest("[data-rs-del]");
        if (delBtn) {
          e.stopPropagation();
          deleteRS(delBtn.dataset.rsDel);
        }
      });
    }

    const btnNew = document.getElementById("rs_btn_new");
    if (btnNew) btnNew.onclick = () => { const id = "rs_" + rsCounter++; customStates[id] = { id, name: "State " + (rsCounter - 1), tVotes: 0, cands: {}, ev: 0, color: "transparent", marginText: "", winName: "" }; activeRS = id; renderRSPanel(); };

    const btnClear = document.getElementById("rs_btn_clear");
    if (btnClear) btnClear.onclick = () => { customStates = {}; countyToCustom = {}; _customStatesCache.states = {}; _customStatesCache.countyToCustom = {}; activeRS = null; refreshMapFills(); renderRSPanel(); };

    const btnExisting = document.getElementById("rs_btn_existing");
    if (btnExisting) btnExisting.onclick = () => {
      customStates = {}; countyToCustom = {};
      usCounties.forEach(c => {
        if (!c.proj) return;
        const sid = "rs_" + c.proj.state;
        if (!customStates[sid]) customStates[sid] = { id: sid, name: c.proj.state, tVotes: 0, cands: {}, ev: 0, color: "", marginText: "", winName: "" };
        countyToCustom[c.fips] = sid;
      });
      activeRS = Object.keys(customStates)[0]; recalcAllRS(); refreshMapFills(); renderRSPanel();
    };

    const btnRandom = document.getElementById("rs_btn_random");
    if (btnRandom) btnRandom.onclick = () => {
      customStates = {}; countyToCustom = {};

      const validCounties = usCounties.filter(c => c.proj);
      const fipsToIndex = {};
      validCounties.forEach((c, i) => fipsToIndex[c.fips] = i);

      const numStates = 50;
      // pick seed counties
      const shuffled = d3.shuffle([...validCounties]);
      const seeds = shuffled.slice(0, numStates);

      seeds.forEach((seed, i) => {
        const sid = "rs_rand_" + i;
        customStates[sid] = { id: sid, name: seed.proj.name, tVotes: 0, cands: {}, ev: 0, color: "", marginText: "", winName: "" };
        countyToCustom[seed.fips] = sid;
      });

      // grow outward from seeds until all counties assigned
      const assigned = new Set(seeds.map(s => s.fips));
      let frontier = [...seeds.map(s => s.fips)];

      while (frontier.length > 0) {
        const next = [];
        d3.shuffle(frontier).forEach(fips => {
          const geomIdx = fipsToGeomIdx[fips];
          if (geomIdx === undefined) return;
          (neighborData[geomIdx] || []).forEach(nIdx => {
            const nFips = geomFips[nIdx];
            if (!assigned.has(nFips) && fipsToIndex[nFips] !== undefined) {
              assigned.add(nFips);
              countyToCustom[nFips] = countyToCustom[fips];
              next.push(nFips);
            }
          });
        });
        frontier = next;
      }

      // assign any still-unassigned county to nearest seed by centroid
      validCounties.forEach(c => {
        if (assigned.has(c.fips) || !c.centroid) return;
        let bestId = null, bestD = Infinity;
        seeds.forEach(s => {
          if (!s.centroid) return;
          const dx = c.centroid[0] - s.centroid[0], dy = c.centroid[1] - s.centroid[1];
          const d = dx * dx + dy * dy;
          if (d < bestD) { bestD = d; bestId = countyToCustom[s.fips]; }
        });
        if (bestId) { countyToCustom[c.fips] = bestId; assigned.add(c.fips); }
      });

      activeRS = Object.keys(customStates)[0];
      recalcAllRS(); refreshMapFills(); renderRSPanel();
    };

    // attach newly added UI listeners
    const toggleLabels = document.getElementById("rs_toggle_labels");
    if (toggleLabels) toggleLabels.addEventListener("change", (e) => {
      customLabelsG.style("display", e.target.checked ? "block" : "none");
    });

    const toggleCounties = document.getElementById("rs_toggle_counties");
    if (toggleCounties) toggleCounties.addEventListener("change", () => {
      refreshMapFills();
    });

    const sortModeEl = document.getElementById("rs_sort_mode");
    if (sortModeEl) sortModeEl.addEventListener("change", () => {
      renderRSPanel();
    });

    function refreshMapFills() {
      const showCounties = document.getElementById("rs_toggle_counties") && document.getElementById("rs_toggle_counties").checked;

      const isRedraw = currentMode === "redraw";
      const isProportional = currentMode === "proportional";

      const projColorKeys = {
        density: "colorDensity",
        voteshare: "colorShare",
        flipped: "colorFlipped",
        shift: "colorShift",
        binary: "colorBinary",
        choropleth: "colorChoro"
      };

      const colorKey = projColorKeys[currentMode];

      // determine the fill callback
      let fillFn;
      if (isRedraw) {
        fillFn = d => {
          const sid = countyToCustom[d.fips];
          return (sid && customStates[sid]) ? customStates[sid].color : "#444";
        };
      } else if (isProportional) {
        fillFn = () => "#f4f6f8"; // clean background mapping
      } else {
        fillFn = d => d.proj ? (d.proj[colorKey] || "#ccc") : "#ccc";
      }

      // determine the stroke callback
      let strokeFn;
      if (isRedraw) {
        if (showCounties) {
          strokeFn = () => "rgba(0,0,0,0.15)"; // subtle county lines inside the state
        } else {
          strokeFn = d => {
            const sid = countyToCustom[d.fips];
            return (sid && customStates[sid]) ? customStates[sid].color : "#444";
          };
        }
      } else if (isProportional) {
        strokeFn = () => "none"; // hide county lines on proportional to un-clutter the bubbles
      } else {
        strokeFn = () => "rgba(255,255,255,0.2)";
      }

      // resolve stroke-width
      let strokeWidthVal;
      if (isRedraw) {
        strokeWidthVal = showCounties ? 0.2 : 0.5;
      } else if (isProportional) {
        strokeWidthVal = 0;
      } else {
        strokeWidthVal = 0.2;
      }

      // apply the configured render loops to the SVG selection
      countyPaths
        .attr("fill", fillFn)
        .attr("stroke", strokeFn)
        .attr("stroke-width", strokeWidthVal);

      // toggle custom boundaries overlay
      d3.select("#custom-borders-path")
        .style("display", isRedraw ? "block" : "none");
    }

    d3.select(window).on("mouseup.redraw", () => {
      if (isPainting) {
        isPainting = false;
        recalcRSStats();
        recalcRSBorders();
        refreshMapFills();
        renderRSPanel();
      }
    });

    // the county layer
    const countyPaths = g.append("g").attr("class", "counties-layer")
      .selectAll("path.county").data(usCounties).join("path")
      .attr("class", "county").attr("d", path)
      .attr("vector-effect", "non-scaling-stroke").attr("stroke-width", 0.2)
      .on("mouseover", function (event, d) {
        if (!d.proj) return;
        highlightPath.attr("d", this.getAttribute("d")).style("display", "block").raise();

        if (isPainting && currentMode === "redraw" && activeRS) {
          countyToCustom[d.fips] = activeRS;
          this.setAttribute("fill", activePaintColor);
          if (document.getElementById("rs_toggle_counties") && !document.getElementById("rs_toggle_counties").checked) {
            this.setAttribute("stroke", activePaintColor);
          }
        }

        let customText = "";
        if (currentMode === "redraw" && countyToCustom[d.fips] && customStates[countyToCustom[d.fips]]) {
          const st = customStates[countyToCustom[d.fips]];
          customText = `<div style="color:#ffcc00; font-size:13px; margin-top:6px; border-top:1px solid #777; padding-top:4px;"><b>${st.name}</b> (${st.ev} EV)<br><b>Net:</b> ${st.winName} ${st.marginText}</div>`;
        }

        tooltip.style("display", "block").html(d.proj.tooltipHtml + customText);
      })
      .on("mousemove", (e) => tooltip.style("left", (e.pageX + 15) + "px").style("top", (e.pageY + 15) + "px"))
      .on("mouseout", function () { highlightPath.style("display", "none"); tooltip.style("display", "none"); })
      .on("mousedown", function (event, d) {
        if (currentMode !== "redraw" || !activeRS || !d.proj) return;

        if (event.button === 2) {
          activePaintColor = customStates[activeRS].color || "#aaa";
          isPainting = true;
          countyToCustom[d.fips] = activeRS;
          this.setAttribute("fill", activePaintColor);
          if (document.getElementById("rs_toggle_counties") && !document.getElementById("rs_toggle_counties").checked) {
            this.setAttribute("stroke", activePaintColor);
          }
        }
      })
      .on("click", function (event, d) {
        if (currentMode !== "redraw" || !activeRS || !d.proj || event.defaultPrevented) return;
        if (event.shiftKey) {
          const bs = d.proj.state;
          usCounties.forEach(c => { if (c.proj && c.proj.state === bs) countyToCustom[c.fips] = activeRS; });
        } else {
          countyToCustom[d.fips] = activeRS;
        }

        requestAnimationFrame(() => {
          recalcAllRS(); refreshMapFills(); renderRSPanel();
        });
      });

    // the circle layer
    const circles = g.append("g").attr("class", "circles-layer")
      .selectAll("circle.symbol").data(usCounties.filter(d => d.proj && d.centroid))
      .join("circle").attr("class", "symbol")
      .attr("transform", d => `translate(${d.centroid})`).attr("r", 0)
      .attr("fill", d => d.proj.colorBinary).attr("fill-opacity", 0.75).attr("stroke", "#fff")
      .attr("stroke-width", 0.5).attr("vector-effect", "non-scaling-stroke").style("pointer-events", "none");

    // the border layer
    const realStateBorders = g.append("g").attr("class", "state-borders-layer").append("path").datum(topojson.mesh(us, us.objects.states, (a, b) => a !== b)).attr("fill", "none").attr("stroke", "#333").attr("stroke-linejoin", "round").attr("vector-effect", "non-scaling-stroke").attr("stroke-width", 0.8).attr("d", path).style("pointer-events", "none");
    const realNationBorders = g.append("g").attr("class", "nation-borders-layer").append("path").datum(topojson.mesh(us, us.objects.nation)).attr("fill", "none").attr("stroke", "#000").attr("stroke-linejoin", "round").attr("vector-effect", "non-scaling-stroke").attr("stroke-width", 1.5).attr("d", path).style("pointer-events", "none");

    // the custom borders layer
    const customBordersPath = g.append("g").attr("class", "custom-borders-layer").append("path").attr("id", "custom-borders-path").attr("fill", "none").attr("stroke", "#000").attr("stroke-linejoin", "round").attr("vector-effect", "non-scaling-stroke").attr("stroke-width", 1.2).style("pointer-events", "none").style("display", "none");
    const customLabelsG = g.append("g").attr("class", "custom-labels-layer").style("pointer-events", "none");

    // maplibre precinct & district map setup
    let precVisCache = null;
    let precViewDirty = true;
    let precColorCache = {};

    let _precColorExprCache = null;
    let _precColorExprKey = null;

    function getPrecinctGPUColorExpression() {
      const key = repColor + "|" + demColor;
      if (_precColorExprCache && _precColorExprKey === key) return _precColorExprCache;

      const toRgbStr = (hex, weight = 1) => {
        const c = d3.color(hex) || d3.color("#888888");
        if (weight !== 1) {
          const w = d3.interpolateRgb("#ffffff", c)(weight);
          const cw = d3.color(w);
          return `rgb(${cw.r}, ${cw.g}, ${cw.b})`;
        }
        return `rgb(${c.r}, ${c.g}, ${c.b})`;
      };

      const marginExpr = [
        "case",
        [">", ["coalesce", ["to-number", ["get", "votes_total"]], 0], 0],
        ["/",
          ["-", ["to-number", ["get", "votes_dem"]], ["to-number", ["get", "votes_rep"]]],
          ["to-number", ["get", "votes_total"]]
        ],
        0
      ];

      _precColorExprCache = [
        "interpolate", ["linear"], marginExpr,
        -0.60, toRgbStr(repColor, 1.0),
        -0.40, toRgbStr(repColor, 0.8),
        -0.20, toRgbStr(repColor, 0.6),
        -0.05, toRgbStr(repColor, 0.3),
        0.00, "#ffffff",
        0.05, toRgbStr(demColor, 0.3),
        0.20, toRgbStr(demColor, 0.6),
        0.40, toRgbStr(demColor, 0.8),
        0.60, toRgbStr(demColor, 1.0)
      ];
      _precColorExprKey = key;
      return _precColorExprCache;
    }

    const PRECINCT_SHUFFLED_FILL_EXPR = ["coalesce", ["feature-state", "color"], "#ffffff"];

    function byVotesDesc(a, b) { return b.votes - a.votes; }

    function throttlePrecinctUpdate() {
      if (currentMode !== "precinct") return;
      if (_precRafId) return;
      _precRafId = requestAnimationFrame(() => {
        _precRafId = 0;
        if (currentMode === "precinct") {
          updatePrecinctColors();
        }
      });
    }

    window._triggerPrecinctUpdate = () => {
      if (currentMode === "precinct") {
        precViewDirty = true;
        throttlePrecinctUpdate();
      }
    };

    async function ensureMapLibreReady() {
      if (_activeMlMap && _activeMlMapReady) return _activeMlMap;

      await ensureMapLibreScript();

      const container = document.getElementById("precinct_map_div");
      if (!container) return null;

      if (_activeMlMap) {
        destroyActiveMlMap();
      }

      return new Promise((resolve) => {
        _activeMlMap = new maplibregl.Map({
          container: "precinct_map_div",
          style: {
            version: 8,
            sources: {},
            layers: [
              {
                id: "bg",
                type: "background",
                paint: { "background-color": "#e2e6ea" }
              }
            ]
          },
          center: [4.875, 3.05],
          zoom: 1,
          maxZoom: 13,
          minZoom: 0,
          dragRotate: false,
          pitchWithRotate: false,
          renderWorldCopies: false,
          attributionControl: false,
          fadeDuration: 0,
          maxTileCacheSize: 512
        });

        _activeMlMap.on("load", () => {
          _activeMlMapReady = true;
          _activeMlMap.resize();
          const cont = _activeMlMap.getContainer();
          if (cont && cont.clientWidth > 0 && cont.clientHeight > 0) {
            try {
              _activeMlMap.fitBounds([[0, 0], [9.75, 6.1]], { padding: 0, animate: false });
            } catch (e) {
              console.warn("Could not fit bounds on load:", e);
            }
          } else {
            _activeMlMap.setCenter([4.875, 3.05]);
            _activeMlMap.setZoom(1);
          }
          resolve(_activeMlMap);
        });

        _activeMlMap.on("moveend", () => {
          if (currentMode === "precinct") {
            precViewDirty = true;
            if (!isUserInteracting) throttlePrecinctUpdate();
          }
        });

        _activeMlMap.on("idle", () => {
          if (currentMode === "precinct") {
            if (!isUserInteracting) throttlePrecinctUpdate();
          }
        });

        _activeMlMap.on("mousemove", (e) => {
          const ev = e.originalEvent;
          tooltip.style("left", (ev.pageX + 15) + "px").style("top", (ev.pageY + 15) + "px");
        });
      });
    }

    function setupPrecinctInteractions() {
      let hoveredBgId = null;
      _activeMlMap.on("mousemove", "precinct-fill", (e) => {
        if (currentMode !== "precinct") return;
        if (!e.features || e.features.length === 0) return;
        const feat = e.features[0];
        const geoid = String(feat.id || (feat.properties && feat.properties.GEOID) || "");
        if (!geoid) return;

        if (hoveredBgId && hoveredBgId !== geoid) {
          _activeMlMap.setFeatureState({ source: "blockgroups", sourceLayer: "blockgroups", id: hoveredBgId }, { hover: false });
        }
        hoveredBgId = geoid;
        _activeMlMap.setFeatureState({ source: "blockgroups", sourceLayer: "blockgroups", id: geoid }, { hover: true });

        _activeMlMap.getCanvas().style.cursor = "pointer";

        const countyFips = normalizeGeoid(geoid).slice(0, 5);
        const props = feat.properties || {};
        const baseTotal = Number(props.votes_total) || 0;
        const baseDem = Number(props.votes_dem) || 0;
        const baseRep = Number(props.votes_rep) || 0;
        const baseOth = Math.max(0, baseTotal - baseDem - baseRep);

        const countyInfo = baseCurrentMap[countyFips];
        const countyName = countyInfo ? countyInfo.county_name : (props.county || props.COUNTY || "unknown");
        const stateName = countyInfo ? countyInfo.state_po : (props.state || props.STATE || "");

        const mults = _fipsMultipliers[countyFips];
        const mD = mults ? mults.mD : 1;
        const mR = mults ? mults.mR : 1;
        const mO = mults ? mults.mO : 1;

        const dem = Math.round(baseDem * mD);
        const rep = Math.round(baseRep * mR);
        const oth = Math.round(baseOth * mO);
        const total = dem + rep + oth;

        const bgResults = [
          { id: demCandId, votes: dem, pct: total > 0 ? dem / total : 0 },
          { id: repCandId, votes: rep, pct: total > 0 ? rep / total : 0 }
        ];

        tpCandidatesInGame.forEach(candId => {
          const share = (mults && mults.tpShares && mults.tpShares[candId] !== undefined) ? mults.tpShares[candId] : (1 / Math.max(1, tpCandidatesInGame.length));
          const candVotes = Math.round(oth * share);
          bgResults.push({
            id: candId,
            votes: candVotes,
            pct: total > 0 ? candVotes / total : 0
          });
        });

        bgResults.sort((a, b) => b.votes - a.votes);

        const winner = bgResults[0];
        const second = bgResults.length > 1 ? bgResults[1] : { votes: 0, pct: 0 };
        const marginVal = winner.pct - second.pct;
        const side = (candsInfo.get(String(winner.id))?.last_name || "Winner");
        const pct = (marginVal * 100).toFixed(1);

        const candRowsHtml = bgResults.slice(0, 4).map(r => {
          const cInfo = candsInfo.get(String(r.id)) || {};
          const candName = (cInfo.last_name || r.id);
          const candColor = cInfo.color_hex || '#888';
          return `
                        <div style="display:flex; align-items:center; margin-bottom: 4px;">
                            <span style="display:inline-block; width:12px; height:12px; background-color:${candColor}; margin-right:8px; border: 1px solid #aaa;"></span>
                            <span style="font-weight:bold;">${candName}: ${(r.pct * 100).toFixed(1)}%</span>
                            <span style="color:#ccc; font-size:12px; margin-left:6px;">(${r.votes.toLocaleString()})</span>
                        </div>
                    `;
        }).join('');

        let customText = "";
        if (countyToCustom[countyFips] && customStates[countyToCustom[countyFips]]) {
          const st = customStates[countyToCustom[countyFips]];
          customText = `<div style="color:#ffcc00; font-size:13px; margin-top:6px; border-top:1px solid #777; padding-top:4px;"><b>${st.name}</b> (${st.ev} ev)<br><b>net:</b> ${st.winName} ${st.marginText}</div>`;
        }

        tooltip.style("display", "block").html(
          `<strong style="font-size:16px">Block group: ${geoid}</strong><br>` +
          `<div style="font-size:12px; color:#bbb; margin-top:-2px; margin-bottom:8px;">County: ${countyName}, State: ${stateName}</div>` +
          candRowsHtml +
          `<hr style="margin:6px 0; border:0; border-top:1px solid #777;"><div style="color:#ddd; font-size:13px; margin-top:4px;"><i>Margin: ${side} +${pct}%</i></div>` +
          customText
        );
      });

      _activeMlMap.on("mouseleave", "precinct-fill", () => {
        if (hoveredBgId && _activeMlMap) {
          _activeMlMap.setFeatureState({ source: "blockgroups", sourceLayer: "blockgroups", id: hoveredBgId }, { hover: false });
          hoveredBgId = null;
        }
        if (_activeMlMap) _activeMlMap.getCanvas().style.cursor = "";
        tooltip.style("display", "none");
      });
    }

    function setupDistrictInteractions() {
      _activeMlMap.on("mousemove", "cd-fill", (e) => {
        if (currentMode !== "districts") return;
        if (!e.features || e.features.length === 0) return;
        const feat = e.features[0];
        const cdCode = String(feat.properties.cd_code || feat.id || "");
        if (!cdCode) return;

        _activeMlMap.getCanvas().style.cursor = "pointer";

        const m = _currentDistrictMargins[cdCode];
        if (!m) return;

        const dem = Math.round(m.dem);
        const rep = Math.round(m.rep);
        const oth = Math.round(m.other);
        const total = dem + rep + oth;

        const districtResults = [
          { id: demCandId, votes: dem, pct: total > 0 ? dem / total : 0 },
          { id: repCandId, votes: rep, pct: total > 0 ? rep / total : 0 }
        ];

        if (tpCandidatesInGame && tpCandidatesInGame.length > 0) {
          tpCandidatesInGame.forEach(candId => {
            const candVotes = Math.round(m.tp ? (m.tp[candId] || 0) : 0);
            districtResults.push({
              id: candId,
              votes: candVotes,
              pct: total > 0 ? candVotes / total : 0
            });
          });
        }

        districtResults.sort((a, b) => b.votes - a.votes);

        const winner = districtResults[0];
        const second = districtResults.length > 1 ? districtResults[1] : { votes: 0, pct: 0 };
        const marginVal = winner.pct - second.pct;
        const sign = (candsInfo.get(String(winner.id))?.last_name || "Winner");
        const pctStr = (marginVal * 100).toFixed(1);

        const candRowsHtml = districtResults.slice(0, 4).map(r => {
          const cInfo = candsInfo.get(String(r.id)) || {};
          const candName = (cInfo.last_name || r.id);
          const candColor = cInfo.color_hex || '#888';
          return `
                        <div style="display:flex; align-items:center; margin-bottom: 4px;">
                            <span style="display:inline-block; width:12px; height:12px; background-color:${candColor}; margin-right:8px; border: 1px solid #aaa;"></span>
                            <span style="font-weight:bold;">${candName}: ${(r.pct * 100).toFixed(1)}%</span>
                            <span style="color:#ccc; font-size:12px; margin-left:6px;">(${r.votes.toLocaleString()})</span>
                        </div>
                    `;
        }).join('');

        let customText = "";
        const matchedFips = Object.keys(countyToCustom).find(fips => countyToCustom[fips] && fips.startsWith(cdCode.slice(0, 2)));
        if (matchedFips && customStates[countyToCustom[matchedFips]]) {
          const st = customStates[countyToCustom[matchedFips]];
          customText = `<div style="color:#ffcc00; font-size:13px; margin-top:6px; border-top:1px solid #777; padding-top:4px;"><b>${st.name}</b> (${st.ev} ev)<br><b>net:</b> ${st.winName} ${st.marginText}</div>`;
        }

        tooltip.style("display", "block").html(
          `<strong style="font-size:16px">District: ${cdCode}</strong><br>` +
          `<div style="font-size:12px; color:#bbb; margin-top:-2px; margin-bottom:8px;">Total votes: ${total.toLocaleString()}</div>` +
          candRowsHtml +
          `<hr style="margin:6px 0; border:0; border-top:1px solid #777;"><div style="color:#ddd; font-size:13px; margin-top:4px;"><i>Margin: ${sign} +${pctStr}%</i></div>` +
          customText
        );
      });

      _activeMlMap.on("mouseleave", "cd-fill", () => {
        if (_activeMlMap) _activeMlMap.getCanvas().style.cursor = "";
        tooltip.style("display", "none");
      });
    }

    async function ensurePrecinctLayers() {
      if (!_activeMlMap || !_activeMlMapReady) return;

      await ensurePmTilesScript();

      if (!window._pmtilesProtocolRegistered && window.pmtiles && window.maplibregl) {
        const protocol = new window.pmtiles.Protocol();
        window.maplibregl.addProtocol("pmtiles", protocol.tile);
        window._pmtilesProtocolRegistered = true;
      }

      await ensureFipsMultipliers(baseCurrentMap, fipsResults, tpCandidatesInGame);

      const tileUrl = `pmtiles://${getPmTilesUrl(CURRENT_YEAR)}`;

      if (!_activeMlMap.getSource("blockgroups")) {
        _activeMlMap.addSource("blockgroups", {
          type: "vector",
          url: tileUrl,
          promoteId: "GEOID",
          maxzoom: 11
        });
      }

      if (!_activeMlMap.getLayer("precinct-fill")) {
        _activeMlMap.addLayer({
          id: "precinct-fill",
          type: "fill",
          source: "blockgroups",
          "source-layer": "blockgroups",
          filter: [">", ["coalesce", ["to-number", ["get", "votes_total"]], 0], 0],
          paint: {
            "fill-color": getPrecinctGPUColorExpression(),
            "fill-opacity": 1
          }
        });
      } else {
        _activeMlMap.setLayoutProperty("precinct-fill", "visibility", "visible");
      }

      if (!_activeMlMap.getLayer("precinct-line")) {
        _activeMlMap.addLayer({
          id: "precinct-line",
          type: "line",
          source: "blockgroups",
          "source-layer": "blockgroups",
          filter: [">", ["coalesce", ["to-number", ["get", "votes_total"]], 0], 0],
          paint: {
            "line-color": "rgba(255,255,255,0.2)",
            "line-width": 0.15
          }
        });
      } else {
        _activeMlMap.setLayoutProperty("precinct-line", "visibility", "visible");
      }

      if (!_precinctLayersAdded) {
        setupPrecinctInteractions();
        _precinctLayersAdded = true;
      }
    }

    function updatePrecinctColors() {
      if (!_activeMlMap || !_activeMlMapReady || isUserInteracting || currentMode !== "precinct") return;

      const loadedPmTilesYear = PMTILES_URLS[CURRENT_YEAR] ? CURRENT_YEAR : "2008";
      let hasActiveShuffle = (loadedPmTilesYear !== CURRENT_YEAR) || (tpCandidatesInGame && tpCandidatesInGame.length > 0);
      if (!hasActiveShuffle) {
        for (let fips in _fipsMultipliers) {
          const mult = _fipsMultipliers[fips];
          if (Math.abs(mult.mD - 1) > 0.001 || Math.abs(mult.mR - 1) > 0.001 || Math.abs(mult.mO - 1) > 0.001) {
            hasActiveShuffle = true;
            break;
          }
        }
      }

      if (!hasActiveShuffle) {
        try {
          _activeMlMap.removeFeatureState({ source: "blockgroups", sourceLayer: "blockgroups" });
        } catch (e) { }
        _activeMlMap.setPaintProperty("precinct-fill", "fill-color", getPrecinctGPUColorExpression());
        precColorCache = {};
        return;
      }

      if (precViewDirty || !precVisCache) {
        let raw;
        try {
          raw = _activeMlMap.queryRenderedFeatures({ layers: ["precinct-fill"] });
        } catch (e) {
          return;
        }
        if (!raw || raw.length === 0) return;
        const seenB = new Set();
        const nextVis = [];
        for (let ri = 0; ri < raw.length; ri++) {
          const rf = raw[ri];
          const rg = normalizeGeoid(rf.id || (rf.properties && rf.properties.GEOID));
          if (!rg || seenB.has(rg)) continue;
          seenB.add(rg);
          const rp = rf.properties || {};
          nextVis.push({
            geoid: rg,
            cf: rg.slice(0, 5),
            vt: Number(rp.votes_total) || 0,
            vd: Number(rp.votes_dem) || 0,
            vr: Number(rp.votes_rep) || 0
          });
        }

        const pruned = {};
        for (let ci = 0; ci < nextVis.length; ci++) {
          const g = nextVis[ci].geoid;
          const prev = precColorCache[g];
          if (prev !== undefined) pruned[g] = prev;
        }
        precColorCache = pruned;

        precVisCache = nextVis;
        precViewDirty = false;
      }

      if (precVisCache.length === 0) return;

      _activeMlMap.setPaintProperty("precinct-fill", "fill-color", PRECINCT_SHUFFLED_FILL_EXPR);

      requestAnimationFrame(() => {
        if (currentMode !== "precinct") return;
        const len = precVisCache.length;
        const numTp = (tpCandidatesInGame && tpCandidatesInGame.length > 0) ? tpCandidatesInGame.length : 0;

        const scratch = numTp > 0 ? [{ id: demCandId, votes: 0 }, { id: repCandId, votes: 0 }] : null;
        if (numTp > 0) {
          for (let ti = 0; ti < numTp; ti++) scratch.push({ id: tpCandidatesInGame[ti], votes: 0 });
        }

        for (let fi = 0; fi < len; fi++) {
          const f = precVisCache[fi];
          const geoid = f.geoid;
          const countyFips = f.cf;

          const mults = _fipsMultipliers[countyFips];
          if (!mults) continue;

          const dem = Math.round(f.vd * mults.mD);
          const rep = Math.round(f.vr * mults.mR);
          const ots = Math.round(Math.max(0, f.vt - f.vd - f.vr) * mults.mO);
          const total = dem + rep + ots;

          let winnerId, maxVotes, secondVotes;

          if (numTp === 0) {
            if (dem >= rep) {
              winnerId = demCandId; maxVotes = dem; secondVotes = rep;
            } else {
              winnerId = repCandId; maxVotes = rep; secondVotes = dem;
            }
          } else {
            scratch[0].id = demCandId; scratch[0].votes = dem;
            scratch[1].id = repCandId; scratch[1].votes = rep;

            const tpShares = mults.tpShares;
            const defaultShare = 1 / numTp;
            for (let ti = 0; ti < numTp; ti++) {
              const candId = tpCandidatesInGame[ti];
              const share = (tpShares && tpShares[candId] !== undefined) ? tpShares[candId] : defaultShare;
              const row = scratch[2 + ti];
              row.id = candId;
              row.votes = Math.round(ots * share);
            }

            scratch.sort(byVotesDesc);

            winnerId = scratch[0].id;
            maxVotes = scratch[0].votes;
            secondVotes = scratch.length > 1 ? scratch[1].votes : 0;
          }

          // margin & color lookup
          const marginVal = total > 0 ? (maxVotes - secondVotes) / total : 0;
          const interpolator = colorInterpolators[winnerId];
          const color = interpolator ? interpolator(Math.sqrt(marginVal)) : "#888888";

          // only touch internals if the state changed
          const sig = winnerId + "_" + color;
          if (precColorCache[geoid] === sig) continue;
          precColorCache[geoid] = sig;

          _activeMlMap.setFeatureState(
            { source: "blockgroups", sourceLayer: "blockgroups", id: geoid },
            { color: color }
          );
        }
      });
    }

    // decade-level boundary-matched fallback helper
    function getFallbackVotesUrl(year, vintage) {
      const v = parseInt(vintage, 10);

      // modern decennial boundary mappings
      if (v >= 118) return getCdVotesUrl("2024", "119");
      if (v >= 113 && v <= 117) {
        const y = parseInt(year, 10);
        if (Math.abs(y - 2020) < Math.abs(y - 2016)) {
          return getCdVotesUrl("2020", "117");
        } else {
          return getCdVotesUrl("2016", "115");
        }
      }
      if (v >= 108 && v <= 112) return getCdVotesUrl("2008", "111");
      if (v >= 103 && v <= 107) return getCdVotesUrl("2008", "111");

      // for older/nonexistent historical cycles
      return "";
    }

    async function initDistrictLayer(vintage) {
      if (!_activeMlMap || !_activeMlMapReady) return;

      const v = vintage || document.getElementById("cd_vintage_selector")?.value || "2026";

      if (_cdCurrentVintage === v && _activeMlMap.getSource("districts-source")) {
        if (_activeMlMap.getLayer("cd-fill")) _activeMlMap.setLayoutProperty("cd-fill", "visibility", "visible");
        if (_activeMlMap.getLayer("cd-line")) _activeMlMap.setLayoutProperty("cd-line", "visibility", "visible");
        recolorDistricts(v, _districtCache.votes[v]);
        return;
      }

      invalidateDistrictCacheIfYearChanged();

      try {
        let geojson, votesTable = {};
        let exactVotesLoaded = false;

        const cachedTable = _districtCache.votes[v];
        const cachedGeo = _districtCache.geojson[v];
        if (cachedTable && cachedGeo) {
          geojson = cachedGeo;
          votesTable = cachedTable;
          exactVotesLoaded = true;
        }

        if (!exactVotesLoaded) try {
          const [geoRes, votesRes] = await Promise.all([
            fetch(getCdGeojsonUrl(v)),
            fetch(getCdVotesUrl(CURRENT_YEAR, v))
          ]);

          if (!geoRes.ok) throw new Error("GeoJSON 404");
          if (!votesRes.ok) throw new Error("Votes file 404");

          geojson = await geoRes.json();
          votesTable = await votesRes.json();
          exactVotesLoaded = true;
        } catch (firstErr) {
          // fetch boundary-matched decade fallback blueprint to retain non-homogeneous splits
          //console.warn(`Votes file 404 for ${CURRENT_YEAR} vintage ${v}. Retrying decade-level fallback...`);
          const fallbackUrl = getFallbackVotesUrl(CURRENT_YEAR, v);
          if (fallbackUrl) {
            try {
              const refMatch = fallbackUrl.match(/cd_votes_\d+_(\d+)\.json/);
              const refVintage = refMatch ? refMatch[1] : "0";

              // load the fallback directly if it is the EXACT same vintage
              // if they are different, we must run the dynamic generator instead
              if (String(v) === String(refVintage)) {
                [geojson, votesTable] = await Promise.all([
                  fetch(getCdGeojsonUrl(v)).then(r => r.json()),
                  fetch(fallbackUrl).then(r => {
                    if (!r.ok) throw new Error("Fallback votes file 404");
                    return r.json();
                  })
                ]);
                exactVotesLoaded = true;
                //console.log(`Loaded matching decennial fallback directly (no generator needed): ${fallbackUrl}`);
              }
            } catch (fallErr) {
              console.warn("Matching decennial fallback failed:", fallErr);
            }
          }

          if (!exactVotesLoaded) {
            // otherwise, load just the GeoJSON and run the generator with proxy
            try {
              geojson = await fetch(getCdGeojsonUrl(v)).then(r => r.json());
            } catch (geoErr) {
              console.error("Could not load GeoJSON for vintage:", v);
              return;
            }
          }
        }

        if (!geojson) return;

        // normalize and ensure cd_code is always populated on features
        geojson.features.forEach(f => {
          const cdCode = getFeatureCdCode(f);
          if (cdCode) {
            f.properties.cd_code = cdCode;
          }
        });

        // convert lat/long to screen space before calculating county weights
        const firstGeom = geojson.features[0]?.geometry;
        let isGeographic = false;
        let firstPt = null;
        if (firstGeom && firstGeom.coordinates) {
          if (firstGeom.type === "Polygon") firstPt = firstGeom.coordinates[0][0];
          else if (firstGeom.type === "MultiPolygon") firstPt = firstGeom.coordinates[0][0][0];
        }
        if (firstPt && Array.isArray(firstPt) && isFinite(firstPt[0]) && firstPt[0] < 0 && firstPt[0] >= -180) {
          isGeographic = true;
        }

        if (isGeographic) {
          projectGeoJsonToScreen(geojson);
        }

        _districtCache.geojson[v] = geojson;

        let finalVotesTable = votesTable;

        if (!exactVotesLoaded) {
          //console.log(`Generating dynamic spatial district weights from county shapes for ${CURRENT_YEAR} / vintage ${v}...`);

          const fallbackUrl = getFallbackVotesUrl(CURRENT_YEAR, v);
          let proxyTable = null;

          if (fallbackUrl) {
            try {
              proxyTable = await fetch(fallbackUrl).then(r => {
                if (!r.ok) throw new Error("Fallback votes file 404");
                return r.json();
              });
              //console.log(`Successfully loaded fallback blueprint from: ${fallbackUrl}`);
            } catch (fallbackErr) {
              console.warn("Could not load fallback blueprint:", fallbackErr);
            }
          }

          let refGeojsonData = null;
          if (proxyTable) {
            let refVintage = "111";
            const refMatch = fallbackUrl.match(/cd_votes_\d+_(\d+)\.json/);
            if (refMatch) refVintage = refMatch[1];

            try {
              if (_districtCache.geojson[refVintage]) {
                refGeojsonData = _districtCache.geojson[refVintage];
              } else {
                refGeojsonData = await fetch(getCdGeojsonUrl(refVintage)).then(r => r.json());
              }
            } catch (refGeoErr) {
              console.warn("Could not load reference GeoJSON for cross-walk:", refGeoErr);
            }
          }

          finalVotesTable = generateDistrictVotesTable(geojson, usCounties, fipsResults, proxyTable, refGeojsonData, proxyTable);
        }

        _districtCache.votes[v] = finalVotesTable;

        const src = _activeMlMap.getSource("districts-source");
        if (src) {
          src.setData(geojson);
        } else {
          _activeMlMap.addSource("districts-source", {
            type: "geojson",
            data: geojson,
            promoteId: "cd_code"
          });
        }

        if (!_activeMlMap.getLayer("cd-fill")) {
          const beforeId = _activeMlMap.getLayer("precinct-line") ? "precinct-line" : undefined;
          _activeMlMap.addLayer({
            id: "cd-fill",
            type: "fill",
            source: "districts-source",
            paint: {
              "fill-color": "#e5e5e8",
              "fill-opacity": 1
            }
          }, beforeId);
        } else {
          _activeMlMap.setLayoutProperty("cd-fill", "visibility", "visible");
        }

        if (!_activeMlMap.getLayer("cd-line")) {
          _activeMlMap.addLayer({
            id: "cd-line",
            type: "line",
            source: "districts-source",
            paint: {
              "line-color": "#ffffff",
              "line-width": 0.8
            }
          });
        } else {
          _activeMlMap.setLayoutProperty("cd-line", "visibility", "visible");
        }

        if (!_districtLayersAdded) {
          setupDistrictInteractions();
          _districtLayersAdded = true;
        }

        _cdCurrentVintage = v;
        invalidateDistrictFillMemo();
        recolorDistricts(v, finalVotesTable);

      } catch (err) {
        console.error("Error drawing districts:", err);
      }
    }

    function removeDistrictLayer() {
      if (!_activeMlMap) return;
      if (_activeMlMap.getLayer("cd-fill")) _activeMlMap.setLayoutProperty("cd-fill", "visibility", "none");
      if (_activeMlMap.getLayer("cd-line")) _activeMlMap.setLayoutProperty("cd-line", "visibility", "none");
    }

    function recolorDistricts(vintage, votesTable) {
      if (!_activeMlMap || !_activeMlMapReady || !_activeMlMap.getLayer("cd-fill")) return;

      const table = votesTable || {};
      const cdMargins = computeCdMargins(table, fipsResults, demCandId, repCandId, tpCandidatesInGame);
      _currentDistrictMargins = cdMargins;

      // if empty, set default color
      const keys = Object.keys(cdMargins);
      if (keys.length === 0) {
        _activeMlMap.setPaintProperty("cd-fill", "fill-color", "#e5e5e8");
        _lastCdFillExpr = "#e5e5e8";
        _lastCdFillSig = "__empty__";
        return;
      }

      const colorMatchExpression = ["match", ["get", "cd_code"]];
      const sigParts = [];

      for (const cdCode in cdMargins) {
        const m = cdMargins[cdCode];

        const candidateVotes = [
          { id: demCandId, votes: m.dem },
          { id: repCandId, votes: m.rep }
        ];
        if (m.tp) {
          for (const candId in m.tp) {
            candidateVotes.push({ id: candId, votes: m.tp[candId] });
          }
        }

        candidateVotes.sort(byVotesDesc);

        const winner = candidateVotes[0];
        const runnerUp = candidateVotes.length > 1 ? candidateVotes[1] : { votes: 0 };

        const totalVotes = m.dem + m.rep + (m.other || 0);
        const marginPct = totalVotes > 0 ? (winner.votes - runnerUp.votes) / totalVotes : 0;

        const interpolator = colorInterpolators[winner.id];
        const color = interpolator ? interpolator(Math.sqrt(marginPct)) : "#888888";
        colorMatchExpression.push(cdCode, color);
        sigParts.push(cdCode, color);
      }

      colorMatchExpression.push("#e5e5e8");

      const sig = sigParts.join("|");
      if (sig === _lastCdFillSig && _lastCdFillExpr) {
        return;
      }

      _activeMlMap.setPaintProperty("cd-fill", "fill-color", colorMatchExpression);
      _lastCdFillExpr = colorMatchExpression;
      _lastCdFillSig = sig;
    }

    function invalidateDistrictFillMemo() {
      _lastCdFillExpr = null;
      _lastCdFillSig = null;
    }

    function setMapMode(uiMode) {
      currentMode = uiMode;
      const isRedraw = uiMode === "redraw";
      const isProp = uiMode === "proportional";
      const isPrecinct = uiMode === "precinct";
      const isDistrict = uiMode === "districts";

      const redrawPanel = document.getElementById("redraw_panel");
      const normalInst = document.getElementById("normal_instructions");
      const redrawInst = document.getElementById("redraw_instructions");
      const cdSelector = document.getElementById("cd_vintage_selector");

      if (redrawPanel) redrawPanel.style.display = isRedraw ? "flex" : "none";
      if (redrawInst) redrawInst.style.display = isRedraw ? "block" : "none";
      if (normalInst) normalInst.style.display = isRedraw ? "none" : "block";
      if (cdSelector) cdSelector.style.display = isDistrict ? "inline-block" : "none";

      realStateBorders.style("display", (isRedraw || isPrecinct || isDistrict) ? "none" : "block");

      if (isRedraw) {
        const labelsChecked = document.getElementById("rs_toggle_labels") ? document.getElementById("rs_toggle_labels").checked : true;
        customLabelsG.style("display", labelsChecked ? "block" : "none");
        if (Object.keys(customStates).length === 0 && document.getElementById("rs_btn_new")) document.getElementById("rs_btn_new").click();
        recalcAllRS(); renderRSPanel();
      } else {
        customLabelsG.style("display", "none");
      }

      const moreSelector = document.getElementById("more_modes_selector");
      if (moreSelector) {
        if (uiMode === "redraw") {
          moreSelector.style.color = "#d9534f";
          moreSelector.style.fontWeight = "bold";
        } else if (uiMode === "precinct") {
          moreSelector.style.color = "#0275d8";
          moreSelector.style.fontWeight = "bold";
        } else if (uiMode === "districts") {
          moreSelector.style.color = "#17a2b8";
          moreSelector.style.fontWeight = "bold";
        } else {
          moreSelector.style.color = "";
          moreSelector.style.fontWeight = "";
        }
      }

      refreshMapFills();

      if (isProp) { const sqrtK = Math.sqrt(currentZoomK); circles.transition().duration(400).attr("r", d => d.baseR / sqrtK); }
      else circles.transition().duration(400).attr("r", 0);

      // toggle maplibre precinct / district container
      const countySvg = document.getElementById("county_svg");
      let precinctMapDiv = document.getElementById("precinct_map_div");
      if (countySvg) {
        if (!precinctMapDiv) {
          precinctMapDiv = document.createElement("div");
          precinctMapDiv.id = "precinct_map_div";
          precinctMapDiv.style.cssText = "width: 100%; height: 100%; display: none; position: absolute; top: 0; left: 0;";
          countySvg.parentNode.insertBefore(precinctMapDiv, countySvg);
          countySvg.parentNode.style.position = "relative";
        }

        if (isPrecinct || isDistrict) {
          countySvg.style.display = "none";
          precinctMapDiv.style.display = "block";

          requestAnimationFrame(async () => {
            await ensureMapLibreReady();
            if (_activeMlMap) {
              _activeMlMap.resize();
              if (isDistrict) {
                if (_activeMlMap.getLayer("precinct-fill")) _activeMlMap.setLayoutProperty("precinct-fill", "visibility", "none");
                if (_activeMlMap.getLayer("precinct-line")) _activeMlMap.setLayoutProperty("precinct-line", "visibility", "none");
                await initDistrictLayer();
              } else {
                if (_activeMlMap.getLayer("cd-fill")) _activeMlMap.setLayoutProperty("cd-fill", "visibility", "none");
                if (_activeMlMap.getLayer("cd-line")) _activeMlMap.setLayoutProperty("cd-line", "visibility", "none");
                await ensurePrecinctLayers();
                precViewDirty = true;
                throttlePrecinctUpdate();
              }
            }
          });
        } else {
          countySvg.style.display = "block";
          precinctMapDiv.style.display = "none";
          if (_activeMlMap) {
            if (_activeMlMap.getLayer("cd-fill")) _activeMlMap.setLayoutProperty("cd-fill", "visibility", "none");
            if (_activeMlMap.getLayer("cd-line")) _activeMlMap.setLayoutProperty("cd-line", "visibility", "none");
            if (_activeMlMap.getLayer("precinct-fill")) _activeMlMap.setLayoutProperty("precinct-fill", "visibility", "none");
            if (_activeMlMap.getLayer("precinct-line")) _activeMlMap.setLayoutProperty("precinct-line", "visibility", "none");
          }
        }
      }
    }

    const mapControls = document.getElementById("map_controls");
    if (mapControls) {
      const radios = mapControls.querySelectorAll("input[name='map_mode']");
      const moreSelector = document.getElementById("more_modes_selector");

      radios.forEach(r => {
        r.addEventListener("change", (e) => {
          if (e.target.checked) {
            if (moreSelector) moreSelector.value = "";
            setMapMode(e.target.value);
          }
        });
      });

      if (moreSelector) {
        moreSelector.addEventListener("change", (e) => {
          const val = e.target.value;
          if (val) {
            radios.forEach(r => r.checked = false);
            setMapMode(val);
          } else {
            const marginRadio = mapControls.querySelector("input[value='choropleth']");
            if (marginRadio) {
              marginRadio.checked = true;
              setMapMode("choropleth");
            }
          }
        });
      }
    }

    const vintageSelector = document.getElementById("cd_vintage_selector");
    if (vintageSelector) {
      vintageSelector.addEventListener("change", () => {
        if (currentMode === "districts") {
          initDistrictLayer(vintageSelector.value);
        }
      });
    }

    let lastZoomK = 1;
    let zoomTicking = false;

    const zoom = d3.zoom().scaleExtent([1, 10])
      .translateExtent([[0, 0], [975, 610]])
      .clickDistance(10)
      .filter(event => { if (currentMode === "redraw" && event.type === "mousedown") return event.button === 0; return !event.button; })
      .on("zoom", (event) => {
        if (currentMode === "precinct" || currentMode === "districts") return;

        // if we zoom down enough and scroll out (mouse) or pinch in (touch), switch maps smoothly
        if (mode === 'seamless' && event.transform.k <= 1.05 && event.sourceEvent) {
          const isWheelOut = event.sourceEvent.type === 'wheel' && event.sourceEvent.deltaY > 0;
          const isPinchOut = event.sourceEvent.type === 'touchmove' && currentZoomK > event.transform.k;

          if (isWheelOut || isPinchOut) {
            if (window._switchToStateMap) {
              window._switchToStateMap();
              setTimeout(() => {
                d3.select("#county_svg").call(zoom.transform, d3.zoomIdentity);
              }, 0);
              return;
            }
          }
        }

        currentZoomK = event.transform.k;
        g.attr("transform", event.transform);

        if (!zoomTicking) {
          requestAnimationFrame(() => {
            if (currentMode === "proportional" && currentZoomK !== lastZoomK) {
              const sqrtK = Math.sqrt(currentZoomK);
              circles.attr("r", d => d.baseR / sqrtK);
            }
            if (currentMode === "redraw" && currentZoomK !== lastZoomK) {
              customLabelsG.selectAll(".rs-lbl-name").style("font-size", `${Math.max(4, 11 / Math.sqrt(currentZoomK))}px`);
              customLabelsG.selectAll(".rs-lbl-ev").style("font-size", `${Math.max(3, 9 / Math.sqrt(currentZoomK))}px`);
            }
            lastZoomK = currentZoomK;
            zoomTicking = false;
          });
          zoomTicking = true;
        }
      });

    window._d3zoom = zoom;
    svg.call(zoom);

    populateCdVintageSelector(CURRENT_YEAR);

    const statusLabel = document.getElementById("county_map_status");
    if (statusLabel) statusLabel.style.display = "none";
    setMapMode("choropleth");

  } catch (err) {
    console.error(err);
    const statusNode = document.getElementById("county_map_status");
    if (statusNode) statusNode.innerHTML = "<span style='color:red'>Error processing map data. Check console.</span>";
  }
}

// The data visualizer from 2012LBM
// many thanks to routevenus for their work here!
(function () {
  const VISUALIZATION_MODES = {
    SOLID: 'solid', MARGINS: 'margins', VOTE_SHARE: 'vote_share',
    CANDIDATE_STRENGTH: 'candidate_strength', COMPETITIVENESS: 'competitiveness',
    TURNOUT_CHANGE: 'turnout_change', TIPPING_POINT: 'tipping_point',
    ISSUE_STANCE: 'issue_stance', ISSUE_WEIGHT: 'issue_weight',
    CANDIDATE_ISSUE_ALIGNMENT: 'candidate_issue_alignment', COALITION_BUILDER: 'coalition_builder',
    CANDIDATE_COMBINER: 'candidate_combiner', SENATE_RACES: 'senate_races',
    HOUSE_COMPOSITION: 'house_composition'
  };

  const SENATE_INCUMBENT_PARTIES = {
    'AZ': 'R', 'CA': 'D', 'CT': 'I', 'DE': 'D', 'FL': 'D', 'HI': 'D', 'IN': 'R', 'ME': 'R',
    'MD': 'D', 'MA': 'R', 'MI': 'D', 'MN': 'D', 'MS': 'R', 'MO': 'D', 'MT': 'D', 'NE': 'D',
    'NV': 'R', 'NJ': 'D', 'NM': 'D', 'NY': 'D', 'ND': 'D', 'OH': 'D', 'PA': 'D', 'RI': 'D',
    'TN': 'R', 'TX': 'R', 'UT': 'R', 'VT': 'I', 'VA': 'D', 'WA': 'D', 'WV': 'D', 'WI': 'D', 'WY': 'R'
  };

  let currentMode = VISUALIZATION_MODES.SOLID, selectedCandidateIndex = 0, candidatePerformanceMode = 'absolute';
  let styleCache = {}, isInitialized = false, candidateMaxPercentages = {}, stateDataCache = {};
  let selectedIssueIndex = 0, selectedAlignmentCandidateIndex = 0, alignmentComparisonMode = 'single';
  let selectedComparisonCandidates = [0, 1, 2, 3], coalitionCandidateIndex = 0, coalitionVoteShare = 0.5;
  let coalitionMode = 'solid', coalitionResults = {}, candidates = [], coalitionTargetState = 'National', coalitionStateOverrides = {};
  let combinedCandidateIndex1 = 0, combinedCandidateIndex2 = 2, combinedCandidateIndex3 = -1, combinerMode = 'two', combinerResults = {};
  let showAverageIssueStance = false, headToHeadMode = false, headToHeadTeam1Index1 = 0, headToHeadTeam1Index2 = 1;
  let headToHeadTeam2Index1 = 2, headToHeadTeam2Index2 = 3, headToHeadResults = {}, legendPosition = null, legendMoved = false;

  const colorCache = {}, stateUpdateQueue = [];
  let animationFrameRequested = false;

  const dragState = { isDragging: false, currentElement: null, startX: 0, startY: 0, startLeft: 0, startTop: 0 };

  function cr(tag, props = {}, style = {}, children = []) {
    const el = document.createElement(tag);
    Object.assign(el, props);
    Object.assign(el.style, style);
    children.forEach(c => {
      if (c != null) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  }

  function makeLegendTable(items, extraRowCallback = null) {
    const table = cr('table', {}, { width: '100%', borderCollapse: 'collapse' });
    items.forEach(item => {
      const tr = table.insertRow();
      const colorCell = tr.insertCell();
      Object.assign(colorCell.style, { width: '14px', height: '12px', backgroundColor: item.color, border: '1px solid #ddd' });
      const labelCell = tr.insertCell();
      labelCell.innerHTML = item.label;
      Object.assign(labelCell.style, { paddingLeft: '6px', fontSize: '10px' });
      if (extraRowCallback) extraRowCallback(tr, item);
    });
    return table;
  }

  function makeDraggable(element, handle = null) {
    const dragHandle = handle || element;
    dragHandle.style.cursor = 'move';
    if (!handle) element.style.borderTop = '3px solid #007acc';
    else {
      handle.style.background = 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)';
      handle.style.borderBottom = '1px solid #ccc';
    }

    const drag = (e) => {
      if (!dragState.isDragging || dragState.currentElement !== element) return;
      e.preventDefault();
      const deltaX = e.clientX - dragState.startX;
      const deltaY = e.clientY - dragState.startY;
      const newLeft = Math.max(0, Math.min(dragState.startLeft + deltaX, window.innerWidth - element.offsetWidth));
      const newTop = Math.max(0, Math.min(dragState.startTop + deltaY, window.innerHeight - element.offsetHeight));
      element.style.left = newLeft + 'px';
      element.style.top = newTop + 'px';
    };

    const stopDrag = (e) => {
      if (!dragState.isDragging || dragState.currentElement !== element) return;
      dragState.isDragging = false;
      dragState.currentElement = null;
      element.style.zIndex = '1000';
      element.style.opacity = '1';
      document.removeEventListener('mousemove', drag);
      document.removeEventListener('mouseup', stopDrag);
      document.body.style.userSelect = '';

      if (['map_legend', 'map_controls'].includes(element.id)) {
        const rect = element.getBoundingClientRect();
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        if (element.id === 'map_legend') {
          legendPosition = { left: rect.left, top: rect.top + scrollTop };
          legendMoved = true;
        }
      }
    };

    const startDrag = (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragState.isDragging = true;
      dragState.currentElement = element;
      const rect = element.getBoundingClientRect();
      dragState.startX = e.clientX;
      dragState.startY = e.clientY;
      dragState.startLeft = rect.left;
      dragState.startTop = rect.top;

      Object.assign(element.style, {
        position: 'absolute', left: rect.left + 'px', top: rect.top + 'px',
        right: 'auto', bottom: 'auto', zIndex: '10001', opacity: '0.9'
      });

      document.addEventListener('mousemove', drag);
      document.addEventListener('mouseup', stopDrag);
      document.body.style.userSelect = 'none';
    };

    dragHandle.addEventListener('mousedown', startDrag);
    dragHandle.addEventListener('touchstart', e => startDrag(new MouseEvent('mousedown', { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY })));
    document.addEventListener('touchmove', e => dragState.isDragging && dragState.currentElement === element && drag(new MouseEvent('mousemove', { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY })) && e.preventDefault(), { passive: false });
    document.addEventListener('touchend', e => dragState.isDragging && dragState.currentElement === element && stopDrag(new MouseEvent('mouseup', {})));
  }

  function getActiveCandidates() {
    if (candidates.length) return candidates;
    const res = campaignTrail_temp.final_state_results[0]?.result || [];
    candidates = res.map(r => campaignTrail_temp.candidate_json.find(c => c.pk === r.candidate)).filter(Boolean);
    return candidates;
  }

  function hexToRgb(hex) {
    const norm = hex.replace(/^#/, '');
    if (colorCache[norm]?.rgb) return colorCache[norm].rgb;
    const num = parseInt(norm, 16);
    const rgb = [(num >> 16) & 0xff, (num >> 8) & 0xff, num & 0xff];
    colorCache[norm] = { rgb };
    return rgb;
  }

  function rgbToHex(r, g, b) {
    r = Math.max(0, Math.min(255, Math.round(r)));
    g = Math.max(0, Math.min(255, Math.round(g)));
    b = Math.max(0, Math.min(255, Math.round(b)));
    const key = `${r},${g},${b}`;
    if (colorCache[key]?.hex) return colorCache[key].hex;
    const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    colorCache[key] = { hex };
    return hex;
  }

  function interpolateColor(c1, c2, factor = 0.5) {
    if (factor <= 0) return c1;
    if (factor >= 1) return c2;
    return c1.map((v, i) => Math.round(v + factor * (c2[i] - v)));
  }

  function varyHexColor(hex, variationFrac = 0.00) {
    return rgbToHex(...hexToRgb(hex).map(c => Math.max(0, Math.min(255, Math.round(c + (Math.random() * 2 - 1) * variationFrac * 255)))));
  }

  function darkenColor(color, amount = 30) {
    const key = `dark_${color}_${amount}`;
    if (colorCache[key]) return colorCache[key];
    return colorCache[key] = rgbToHex(...hexToRgb(color).map(v => Math.max(0, v - amount)));
  }

  function blendMarginColor(baseColor, margin) {
    const key = `margin_${baseColor}_${(margin * 1000 | 0)}`;
    if (colorCache[key]) return colorCache[key];
    let factor = margin < 0.01 ? 0.15 :
      margin < 0.05 ? 0.15 + (margin - 0.01) * 8 :
        margin < 0.10 ? 0.47 + (margin - 0.05) * 5 :
          margin < 0.15 ? 0.72 + (margin - 0.10) * 3 :
            0.87 + Math.min((margin - 0.15) * 1.3, 0.13);
    return colorCache[key] = rgbToHex(...interpolateColor([255, 255, 255], hexToRgb(baseColor), factor));
  }

  function blendPerformanceColor(baseColor, percent, data) {
    const key = `perf_${baseColor}_${percent.toFixed(4)}_${data.max.toFixed(4)}`;
    if (colorCache[key]) return colorCache[key];

    const baseRGB = hexToRgb(baseColor);
    const hasEVs = campaignTrail_temp.final_overall_results.find(r => r.candidate == data.pk)?.electoral_votes > 0;
    let targetRGB, intensity;

    if (!hasEVs || data.max <= 0.15) {
      const norm = percent / Math.max(data.max, 0.001);
      if (norm > 0.85) { targetRGB = baseRGB; intensity = 0.9; }
      else if (norm > 0.70) { targetRGB = baseRGB.map(c => Math.min(255, c + 15)); intensity = 0.75; }
      else if (norm > 0.55) { targetRGB = baseRGB.map(c => Math.min(255, c + 35)); intensity = 0.60; }
      else if (norm > 0.40) { targetRGB = baseRGB.map(c => Math.min(255, c + 60)); intensity = 0.45; }
      else if (norm > 0.25) { targetRGB = baseRGB.map(c => Math.min(255, c + 90)); intensity = 0.35; }
      else if (norm > 0.10) { targetRGB = baseRGB.map(c => Math.min(255, c + 120)); intensity = 0.25; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 150)); intensity = 0.18; }
    } else if (data.max > 0.75 && data.max - data.p90 > 0.15) {
      if (percent > data.p90) { targetRGB = baseRGB; intensity = 0.95; }
      else if (percent > data.avg) { targetRGB = baseRGB.map(c => Math.min(255, c + 30)); intensity = 0.6 + ((percent - data.avg) / (data.p90 - data.avg || 1) * 0.3); }
      else if (percent > data.p10) { targetRGB = baseRGB.map(c => Math.min(255, c + 80)); intensity = 0.3 + ((percent - data.p10) / (data.avg - data.p10 || 1) * 0.25); }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 120)); intensity = 0.2 + (data.p10 > 0 ? (percent / data.p10) * 0.15 : 0); }
    } else if (data.max > 0.40) {
      const norm = percent / data.max;
      if (norm > 0.8) { targetRGB = baseRGB; intensity = 0.85 + (norm - 0.8) * 0.75; }
      else if (norm > 0.6) { targetRGB = baseRGB.map(c => Math.min(255, c + 20)); intensity = 0.7 + (norm - 0.6) * 0.75; }
      else if (norm > 0.4) { targetRGB = baseRGB.map(c => Math.min(255, c + 50)); intensity = 0.5 + (norm - 0.4) * 1.0; }
      else if (norm > 0.2) { targetRGB = baseRGB.map(c => Math.min(255, c + 80)); intensity = 0.3 + (norm - 0.2) * 1.0; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 110)); intensity = 0.2 + norm * 0.5; }
    } else if (data.max > 0.15) {
      const exp = Math.pow(percent / data.max, 0.7);
      if (exp > 0.7) { targetRGB = baseRGB.map(c => Math.min(255, c + 10)); intensity = 0.7 + (exp - 0.7) * 0.8; }
      else if (exp > 0.4) { targetRGB = baseRGB.map(c => Math.min(255, c + 40)); intensity = 0.45 + (exp - 0.4) * 0.8; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 80)); intensity = 0.25 + exp * 0.5; }
    }
    return colorCache[key] = rgbToHex(...interpolateColor([255, 255, 255], targetRGB, intensity));
  }

  function blendRelativePerformanceColor(baseColor, relPct, avg) {
    const key = `rel_perf_${baseColor}_${relPct.toFixed(4)}_${avg.toFixed(4)}`;
    if (colorCache[key]) return colorCache[key];
    const baseRGB = hexToRgb(baseColor);
    let targetRGB, intensity;

    if (avg < 0.10) {
      const ratio = avg > 0 ? (relPct + avg) / avg : 1;
      if (ratio > 2.0) { targetRGB = baseRGB.map(c => Math.max(0, c - 30)); intensity = 0.95; }
      else if (ratio > 1.5) { targetRGB = baseRGB.map(c => Math.max(0, c - 20)); intensity = 0.85; }
      else if (ratio > 1.2) { targetRGB = baseRGB; intensity = 0.75; }
      else if (ratio > 0.8) { targetRGB = baseRGB.map(c => Math.min(255, c + 30)); intensity = 0.60; }
      else if (ratio > 0.5) { targetRGB = baseRGB.map(c => Math.min(255, c + 60)); intensity = 0.45; }
      else if (ratio > 0.2) { targetRGB = baseRGB.map(c => Math.min(255, c + 90)); intensity = 0.30; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 120)); intensity = 0.20; }
    } else {
      if (relPct > 0.15) { targetRGB = baseRGB.map(c => Math.max(0, c - 30)); intensity = 0.95; }
      else if (relPct > 0.10) { targetRGB = baseRGB.map(c => Math.max(0, c - 20)); intensity = 0.90; }
      else if (relPct > 0.05) { targetRGB = baseRGB.map(c => Math.max(0, c - 10)); intensity = 0.85; }
      else if (relPct > 0.02) { targetRGB = baseRGB; intensity = 0.80; }
      else if (relPct > -0.02) { targetRGB = baseRGB.map(c => Math.min(255, c + 20)); intensity = 0.65; }
      else if (relPct > -0.05) { targetRGB = baseRGB.map(c => Math.min(255, c + 40)); intensity = 0.50; }
      else if (relPct > -0.10) { targetRGB = baseRGB.map(c => Math.min(255, c + 70)); intensity = 0.35; }
      else if (relPct > -0.15) { targetRGB = baseRGB.map(c => Math.min(255, c + 100)); intensity = 0.25; }
      else { targetRGB = baseRGB.map(c => Math.min(255, c + 130)); intensity = 0.15; }
    }
    return colorCache[key] = rgbToHex(...interpolateColor([255, 255, 255], targetRGB, intensity));
  }

  function getCompetitivenessColor(margin) {
    const m = margin;
    return m < 0.01 ? "#FF0000" : m < 0.025 ? "#FF3300" : m < 0.05 ? "#FF6600" :
      m < 0.075 ? "#FF9900" : m < 0.10 ? "#FFCC00" : m < 0.15 ? "#FFFF00" :
        m < 0.20 ? "#AADD00" : m < 0.30 ? "#55BB00" : "#0000FF";
  }

  function getTurnoutChangeColor(c) {
    return c <= -10 ? "#8B0000" : c <= -7.5 ? "#B22222" : c <= -5 ? "#FF0000" :
      c <= -2.5 ? "#FF6347" : c <= -1 ? "#FFA07A" : c < 1 ? "#F5F5F5" :
        c < 2.5 ? "#90EE90" : c < 5 ? "#3CB371" : c < 7.5 ? "#2E8B57" :
          c < 10 ? "#228B22" : "#006400";
  }

  function getStanceNumber(val) {
    const params = campaignTrail_temp.global_parameter_json?.[0]?.fields;
    if (params) {
      if (val <= params.issue_stance_1_max) return 1;
      if (val <= params.issue_stance_2_max) return 2;
      if (val <= params.issue_stance_3_max) return 3;
      if (val <= params.issue_stance_4_max) return 4;
      if (val <= params.issue_stance_5_max) return 5;
      if (val <= params.issue_stance_6_max) return 6;
      return 7;
    }
    return val <= -0.71 ? 1 : val <= -0.42 ? 2 : val <= -0.13 ? 3 : val <= 0.16 ? 4 : val <= 0.45 ? 5 : val <= 0.74 ? 6 : 7;
  }

  function getIssueStanceColor(val) {
    return ["#8B0000", "#FF0000", "#FF8D1C", "#FFD700", "#32CD32", "#0000FF", "#000080"][getStanceNumber(val) - 1];
  }

  function getIssueWeightRange(idx) {
    const issue = campaignTrail_temp.issues_json?.[idx];
    if (!issue) return null;
    let min = Infinity, max = -Infinity, has = false;
    campaignTrail_temp.final_state_results.forEach(r => {
      const data = campaignTrail_temp.state_issue_score_json?.find(s => s.fields.state === r.state && s.fields.issue === issue.pk);
      if (data) { min = Math.min(min, data.fields.weight); max = Math.max(max, data.fields.weight); has = true; }
    });
    return has ? { min, max } : null;
  }

  function getIssueWeightColor(weight, idx) {
    const range = getIssueWeightRange(idx);
    if (!range) return "#F8F8FF";
    if (range.min === range.max) return "#C9C9C9";
    if ((range.max - range.min) <= 0.15) {
      const w = Math.min(weight, 1.0);
      return w < 0.1 ? "#F8F8FF" : w < 0.25 ? "#E6E6FA" : w < 0.4 ? "#B0C4DE" :
        w < 0.55 ? "#87CEEB" : w < 0.7 ? "#4682B4" : w < 0.85 ? "#1E90FF" : "#0000CD";
    }
    return rgbToHex(...interpolateColor([248, 248, 255], [0, 0, 205], Math.max(0, Math.min(1, (weight - range.min) / (range.max - range.min)))));
  }

  function getCandidateIssueAlignment(sScore, cScore) {
    const a = Math.abs(sScore - cScore);
    return a < 0.2 ? "#006400" : a < 0.4 ? "#228B22" : a < 0.6 ? "#32CD32" :
      a < 0.8 ? "#FFD700" : a < 1.0 ? "#FF8C00" : a < 1.2 ? "#FF4500" : "#8B0000";
  }

  function blendVoteShareColor(baseColor, voteShare) {
    const key = `voteshare_${baseColor}_${voteShare.toFixed(4)}`;
    if (colorCache[key]) return colorCache[key];
    const [r, g, b] = hexToRgb(baseColor).map(c => c / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b), diff = max - min;
    let h = 0, s = 0, l = (max + min) / 2;
    if (diff !== 0) {
      s = l > 0.5 ? diff / (2 - max - min) : diff / (max + min);
      h = (max === r ? (g - b) / diff + (g < b ? 6 : 0) : max === g ? (b - r) / diff + 2 : (r - g) / diff + 4) / 6;
    }
    const h2r = (p, q, t) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const rgbFn = (h, s, l) => {
      if (s === 0) return [l * 255, l * 255, l * 255];
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
      return [h2r(p, q, h + 1 / 3) * 255, h2r(p, q, h) * 255, h2r(p, q, h - 1 / 3) * 255];
    };
    let nL, nS;
    if (voteShare < 0.10) { nL = 0.97; nS = Math.min(s * 0.15, 0.1); }
    else if (voteShare < 0.20) { nL = 0.95; nS = Math.min(s * 0.25, 0.2); }
    else if (voteShare < 0.30) { nL = 0.92; nS = Math.min(s * 0.4, 0.35); }
    else if (voteShare < 0.40) { nL = 0.88; nS = Math.min(s * 0.6, 0.5); }
    else if (voteShare < 0.50) { nL = 0.82; nS = Math.min(s * 0.8, 0.7); }
    else if (voteShare < 0.60) { nL = 0.72; nS = Math.min(s * 1.0, 0.85); }
    else if (voteShare < 0.70) { nL = 0.60; nS = Math.min(s * 1.1, 0.95); }
    else if (voteShare < 0.80) { nL = 0.48; nS = Math.min(s * 1.15, 1.0); }
    else if (voteShare < 0.90) { nL = 0.35; nS = Math.min(s * 1.2, 1.0); }
    else { nL = 0.25; nS = Math.min(s * 1.25, 1.0); }
    return colorCache[key] = rgbToHex(...rgbFn(h, nS, nL));
  }

  function calculatePercentile(values, p) {
    if (!values?.length) return 0;
    const s = [...values].sort((a, b) => a - b);
    return s[Math.floor(s.length * (p / 100))];
  }

  function getTurnoutChangeData() {
    const out = {};
    campaignTrail_temp.states_json.forEach(state => {
      let v = 0;
      const res = campaignTrail_temp.final_state_results.find(r => r.state === state.pk);
      if (res?.result) res.result.forEach(c => v += c.votes || 0);
      else v = state.fields.popular_votes;
      const orig = campaignTrail_temp.TurnoutSystem?.originalTurnouts?.[state.pk] || state.fields.popular_votes;
      out[state.pk] = orig > 0 ? ((v - orig) / orig) * 100 : 0;
    });
    return out;
  }

  function analyzePerformanceData() {
    candidateMaxPercentages = {};
    getActiveCandidates().forEach(c => {
      candidateMaxPercentages[c.pk] = { max: 0, min: 1, avg: 0, median: 0, counts: 0, percentiles: [], pk: c.pk, hasElectoralVotes: false };
    });
    campaignTrail_temp.final_state_results.forEach(s => {
      if (s.abbr === "DC") return;
      s.result.forEach(r => {
        const d = candidateMaxPercentages[r.candidate];
        if (d) { d.max = Math.max(d.max, r.percent); d.min = Math.min(d.min, r.percent); d.avg += r.percent; d.counts++; d.percentiles.push(r.percent); }
      });
    });
    Object.values(candidateMaxPercentages).forEach(d => {
      if (d.counts > 0) {
        d.avg /= d.counts;
        d.percentiles.sort((a, b) => a - b);
        d.median = d.percentiles[Math.floor(d.percentiles.length / 2)];
        d.p10 = calculatePercentile(d.percentiles, 10);
        d.p90 = calculatePercentile(d.percentiles, 90);
        d.p95 = calculatePercentile(d.percentiles, 95);
      }
    });
  }

  function getPerformanceThresholds(pk) {
    const d = candidateMaxPercentages[pk];
    if (!d || d.counts === 0) return [0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0.05];
    let max = d.max, thresholds;
    const hasEV = campaignTrail_temp.final_overall_results.find(r => r.candidate == pk)?.electoral_votes > 0;
    const dcRes = campaignTrail_temp.final_state_results.find(r => r.abbr === "DC")?.result.find(c => c.candidate === pk);
    if (dcRes && dcRes.percent === max && max > d.p90 * 1.3 && d.p90 > 0.10) max = d.p90 * 1.1;

    if (!hasEV || max <= 0.15) {
      if (max > 0.08) thresholds = [max, max * 0.85, max * 0.7, max * 0.55, max * 0.4, max * 0.25, max * 0.12];
      else if (max > 0.03) thresholds = [max, max * 0.8, max * 0.6, max * 0.4, max * 0.25, max * 0.1];
      else { const inc = max / 5; thresholds = [max, max - inc * 0.8, max - inc * 1.8, max - inc * 2.9, max - inc * 4.1]; }
    } else if (max > 0.50) {
      if (max - d.p90 > 0.20) thresholds = [max, Math.max(d.p90, max * 0.88), Math.max(d.avg + (d.p90 - d.avg) * 0.6, max * 0.75), Math.max(d.avg, max * 0.62), Math.max(d.avg * 0.7, max * 0.45), Math.max(d.p10, max * 0.28), Math.max(d.min, max * 0.15)];
      else thresholds = [max, max * 0.85, max * 0.7, max * 0.55, max * 0.4, max * 0.25, max * 0.12];
    } else if (max > 0.25) thresholds = [max, max * 0.82, max * 0.65, max * 0.48, max * 0.32, max * 0.18, max * 0.08];
    else { const base = Math.pow(max, 1 / 6); thresholds = [max, Math.pow(base, 5), Math.pow(base, 4.2), Math.pow(base, 3.5), Math.pow(base, 2.8), Math.pow(base, 2), Math.pow(base, 1.2)]; }

    thresholds = thresholds.filter(v => v > 0).filter((v, i, a) => i === 0 || v < a[i - 1] * 0.9);
    if (thresholds.length < 4) { const st = max / 4; thresholds = [max, max - st, max - st * 2, max - st * 3].filter(v => v > 0); }
    return thresholds;
  }

  function getCoalitionPerformanceThresholds(d) {
    if (!d || d.max === d.min) return [0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0.05];
    const max = Math.max(d.max, 0.01);
    if (max > 0.75 && max - d.p90 > 0.15) return max > d.p90 ? [max, d.p90 + (max - d.p90) * 0.5, d.p90, d.avg + (d.p90 - d.avg) * 0.5, d.avg, d.p10, d.min].filter((v, i, a) => i === 0 || v < a[i - 1] * 0.95) : [max, d.p90, d.avg, d.p10, d.min];
    else if (max > 0.40) return [1, 0.95, 0.9, 0.8, 0.65, 0.5, 0.3].map(s => Math.max(max * s, max - (0.04 * (1 - s) * 10)));
    else if (max > 0.10) return [max, max * 0.8, max * 0.6, max * 0.4, max * 0.25, max * 0.15];
    else if (max > 0.03) return [max, max * 0.75, max * 0.5, max * 0.25, max * 0.1];
    else { const st = max / 4; return [max, max - st, max - st * 2, max - st * 3, 0].filter(v => v > 0); }
  }

  function applyColorVariations() {
    if (window._colorVariationsApplied) return;
    campaignTrail_temp.candidate_json.forEach(c => {
      const f = c.fields;
      f._original_color_hex = f._original_color_hex || f.color_hex;
      f._original_secondary_color_hex = f._original_secondary_color_hex || f.secondary_color_hex || f.color_hex;
      f.color_hex = varyHexColor(f._original_color_hex, 0.00);
      f.secondary_color_hex = f.secondary_color_hex ? varyHexColor(f._original_secondary_color_hex, 0.00) : rgbToHex(...interpolateColor(hexToRgb(f.color_hex), [255, 255, 255], 0.7));
    });
    if (window.HistHexcolour?.map) window.HistHexcolour = window.HistHexcolour.map(h => varyHexColor(h, 0.0));
    window._colorVariationsApplied = true;
  }

  function getTopCandidates(limit = 5) {
    let tot = 0, cands = campaignTrail_temp.final_overall_results.map(r => {
      tot += r.popular_votes;
      return { pk: r.candidate, candidate: campaignTrail_temp.candidate_json.find(c => c.pk === r.candidate), electoral_votes: r.electoral_votes, popular_votes: r.popular_votes };
    }).filter(c => c.candidate);
    const win = cands.filter(c => c.electoral_votes > 0).sort((a, b) => b.electoral_votes !== a.electoral_votes ? b.electoral_votes - a.electoral_votes : b.popular_votes - a.popular_votes);
    return win.length ? win.slice(0, limit) : cands.filter(c => c.popular_votes / tot > 0.05).sort((a, b) => b.popular_votes - a.popular_votes).slice(0, limit);
  }

  function getSenateRaceData() {
    const d = window.campaignTrail_temp?.__congress2012?.senateDetails?.byState;
    if (!d) return null;
    const m = new Map((window.campaignTrail_temp.states_json || []).map(s => [s.fields.name, s.fields.abbr]));
    const out = {};
    for (const n in d) {
      const abbr = m.get(n);
      if (!abbr) continue;
      let dem = 0, rep = 0, trd = 0;
      d[n].results.forEach(c => { const p = c.party.toLowerCase(); if (p.includes('dem')) dem += c.pct; else if (p.includes('rep')) rep += c.pct; else trd += c.pct; });
      out[abbr] = { dem, rep, trd };
    }
    return out;
  }

  function getHouseCompositionData() {
    const E = window.campaignTrail_temp || window.e;
    const con = E.__congress2012;
    if (!con?.house) return { _totals: { dem: 0, rep: 0, ind: 0, total: 435 } };
    const tDem = con.house.dem, pool = [];
    let dId, rId, cDem = 0;
    E.candidate_json.forEach(c => { const p = (c.fields.party || "").toLowerCase(); if (p.includes("dem")) dId = c.pk; if (p.includes("rep")) rId = c.pk; });
    (E.states_json || []).forEach(s => {
      const abbr = s.fields.abbr, m = window.HOUSE_2012_DATA?.[abbr] || { seats: 0, bias: 0 };
      if (m.seats === 0) return;
      const res = E.final_state_results.find(r => r.state === s.pk);
      const dV = res?.result.find(r => r.candidate === dId)?.percent || 0.5, rV = res?.result.find(r => r.candidate === rId)?.percent || 0.5;
      const p = dV / (dV + rV || 1), iS = (abbr === "OH" && rV < 0.46) ? 1 : 0;
      let dS = Math.round((m.seats - iS) * Math.max(0, Math.min(1, p + m.bias)));
      pool.push({ abbr, seats: m.seats, iS, dS, p, bias: m.bias, score: p + m.bias });
      cDem += dS;
    });
    for (let safe = 0; cDem !== tDem && safe < 1000; safe++) {
      const step = tDem > cDem ? 1 : -1;
      pool.sort((a, b) => step === 1 ? b.score - a.score : a.score - b.score);
      for (const s of pool) {
        if (step === 1 && s.dS < s.seats - s.iS) { s.dS++; cDem++; break; }
        if (step === -1 && s.dS > 0) { s.dS--; cDem--; break; }
      }
    }
    const out = { _totals: { dem: tDem, rep: 435 - tDem - (con.house.ind || 0), ind: con.house.ind || 0, total: 435 } };
    pool.forEach(s => {
      const rS = s.seats - s.iS - s.dS, dPct = (s.dS / s.seats) * 100, rPct = (rS / s.seats) * 100;
      let c = "#E6E6E6";
      if (s.iS > 0 && s.abbr === "OH") c = "#FFDE3A";
      else if (dPct > 50) c = dPct >= 100 ? "#0000AA" : dPct >= 80 ? "#2b6cb8" : dPct >= 70 ? "#0487E6" : dPct >= 60 ? "#3A9FE0" : "#9DCDF3";
      else if (rPct > 50) c = rPct >= 100 ? "#880000" : rPct >= 80 ? "#c12525" : rPct >= 70 ? "#DD2929" : rPct >= 60 ? "#FF3333" : "#FF9999";
      else if (dPct === 50 && rPct === 50) c = "#D896FF";
      out[s.abbr] = { demSeats: s.dS, repSeats: rS, indSeats: s.iS, seats: s.seats, color: c, demShare: s.p };
    });
    return out;
  }

  function getEffectiveCandidateIssueScore(candPk, issuePk) {
    const baseObj = campaignTrail_temp.candidate_issue_score_json?.find(
      ci => ci.fields.candidate === candPk && ci.fields.issue === issuePk
    );
    if (!baseObj) return null;

    const gp = campaignTrail_temp.global_parameter_json?.[0]?.fields ?? {};
    const candWeight = gp.candidate_issue_weight ?? 1;
    const rmWeight = gp.running_mate_issue_weight ?? 0;
    const isPlayer = String(candPk) === String(campaignTrail_temp.candidate_id);

    let rmScore = 0;
    let activeRmWeight = 0;
    if (isPlayer) {
      const rmIssue = campaignTrail_temp.running_mate_issue_score_json?.find(
        x => x.fields.issue === issuePk
      );
      if (rmIssue) {
        rmScore = rmIssue.fields.issue_score;
        activeRmWeight = rmWeight;
      }
    }

    let g = 0, b = 0;
    const answers = campaignTrail_temp.player_answers || [];
    if (answers.length > 0 && campaignTrail_temp.answer_score_issue_json) {
      const answersSet = new Set(answers);
      for (const answ of campaignTrail_temp.answer_score_issue_json) {
        const f = answ.fields;
        if (f.issue !== issuePk || !answersSet.has(f.answer)) continue;

        let tag = f.tag;
        if (!tag) {
          if (f.candidate != null && f.state == null) tag = 'CANDIDATE';
          else if (f.state != null && f.candidate == null) tag = 'STATE';
          else if (f.candidate == null && f.state == null) tag = 'CANDIDATE';
        }

        if (tag === 'CANDIDATE') {
          const targetCand = f.candidate ?? campaignTrail_temp.candidate_id;
          if (String(targetCand) === String(candPk)) {
            g += f.issue_score * f.issue_importance;
            b += f.issue_importance;
          }
        }
      }
    }

    const denom = candWeight + activeRmWeight + b;
    return denom > 0
      ? (baseObj.fields.issue_score * candWeight + rmScore * activeRmWeight + g) / denom
      : baseObj.fields.issue_score;
  }

  function prepareStyles() {
    if (Object.keys(styleCache).length > 0) return;
    applyColorVariations();
    analyzePerformanceData();
    const tChange = getTurnoutChangeData();
    styleCache = { solid: {}, margins: {}, candidate_strength: {}, competitiveness: {}, turnout_change: {}, vote_share: {}, issue_stance: {}, issue_weight: {}, candidate_issue_alignment: {}, tipping_point: {}, coalition_builder: {}, candidate_combiner: {}, senate_races: {}, house_composition: {} };
    if (!getActiveCandidates().length) return;

    const sD = getSenateRaceData();
    if (sD) Object.keys(sD).forEach(abbr => {
      const r = sD[abbr];
      let winC = "#C9C9C9", m = 0;
      if (r.dem > r.rep && r.dem > (r.trd || 0)) { winC = "#0487E6"; m = r.dem - Math.max(r.rep, r.trd || 0); }
      else if (r.rep > r.dem && r.rep > (r.trd || 0)) { winC = "#DD2929"; m = r.rep - Math.max(r.dem, r.trd || 0); }
      else if ((r.trd || 0) > 0) { winC = "#FFDE3A"; m = r.trd - Math.max(r.dem, r.rep); }
      const hm = blendMarginColor(winC, m), hg = (winC === "#C9C9C9") ? "#CCCCCC" : (
        ['D', 'R', 'I'][['#0487E6', '#DD2929', '#FFDE3A'].indexOf(winC)] === SENATE_INCUMBENT_PARTIES[abbr]
          ? { 'D': '#92C5DE', 'R': '#F48882', 'I': '#999999' } : { 'D': '#0671B0', 'R': '#CA0120', 'I': '#666666' }
      )[['D', 'R', 'I'][['#0487E6', '#DD2929', '#FFDE3A'].indexOf(winC)]];
      styleCache.senate_races[abbr] = { solidFill: winC, solidHoverFill: darkenColor(winC), marginFill: hm, marginHoverFill: darkenColor(hm), holdsGainsFill: hg, holdsGainsHoverFill: darkenColor(hg) };
    });

    const hD = getHouseCompositionData();
    Object.keys(hD).forEach(a => { if (a !== '_totals') styleCache.house_composition[a] = { fill: hD[a].color, hoverFill: hD[a].color }; });

    campaignTrail_temp.final_state_results.forEach(sr => {
      const abbr = sr.abbr, id = sr.state;
      stateDataCache[abbr] = { id, results: sr.result, turnoutChange: tChange[id] || 0 };
      if (sr.result_time <= 500 && sr.result.length) {
        const winId = sr.result[0].candidate, win = getActiveCandidates().find(c => c.pk === winId);
        if (win) {
          const m = sr.result.length >= 2 ? sr.result[0].percent - sr.result[1].percent : 1;
          const mc = blendMarginColor(win.fields.color_hex, m);
          styleCache.solid[abbr] = { fill: win.fields.color_hex, hoverFill: darkenColor(win.fields.color_hex) };
          styleCache.margins[abbr] = { fill: mc, hoverFill: darkenColor(mc) };
          const cc = getCompetitivenessColor(m);
          styleCache.competitiveness[abbr] = { fill: cc, hoverFill: darkenColor(cc) };
          const tc = getTurnoutChangeColor(tChange[id] || 0);
          styleCache.turnout_change[abbr] = { fill: tc, hoverFill: darkenColor(tc) };
          const vc = blendVoteShareColor(win.fields.color_hex, sr.result[0].percent);
          styleCache.vote_share[abbr] = { fill: vc, hoverFill: darkenColor(vc) };

          if (campaignTrail_temp.issues_json && campaignTrail_temp.state_issue_score_json) {
            styleCache.issue_stance[abbr] = { stanceValues: [] }; styleCache.issue_weight[abbr] = {}; styleCache.candidate_issue_alignment[abbr] = {};
            campaignTrail_temp.issues_json.forEach((iss, iIdx) => {
              const sid = campaignTrail_temp.state_issue_score_json.find(si => si.fields.state === id && si.fields.issue === iss.pk);
              if (sid) {
                const ss = sid.fields.state_issue_score, w = sid.fields.weight, sc = getIssueStanceColor(ss);
                styleCache.issue_stance[abbr][iIdx] = { fill: sc, hoverFill: darkenColor(sc), stanceValue: ss };
                styleCache.issue_stance[abbr].stanceValues.push(ss);
                const wc = getIssueWeightColor(w, iIdx);
                styleCache.issue_weight[abbr][iIdx] = { fill: wc, hoverFill: darkenColor(wc) };
                styleCache.candidate_issue_alignment[abbr][iIdx] = {};
                getActiveCandidates().forEach((cand, cIdx) => {
                  const cScore = getEffectiveCandidateIssueScore(cand.pk, iss.pk);
                  const alignC = cScore != null ? getCandidateIssueAlignment(ss, cScore) : "#C9C9C9";
                  styleCache.candidate_issue_alignment[abbr][iIdx][cIdx] = { fill: alignC, hoverFill: darkenColor(alignC), alignment: cScore != null ? Math.abs(ss - cScore) : 999 };
                });
              }
            });
            if (styleCache.issue_stance[abbr].stanceValues.length) {
              const avg = styleCache.issue_stance[abbr].stanceValues.reduce((a, b) => a + b, 0) / styleCache.issue_stance[abbr].stanceValues.length;
              const ac = getIssueStanceColor(avg);
              styleCache.issue_stance[abbr].average = { fill: ac, hoverFill: darkenColor(ac), stanceValue: avg };
              styleCache.candidate_issue_alignment[abbr].average = {};
              getActiveCandidates().forEach((cand, cIdx) => {
                let t = 0, c = 0;
                campaignTrail_temp.issues_json.forEach(iss => {
                  const cScore = getEffectiveCandidateIssueScore(cand.pk, iss.pk);
                  if (cScore != null) { t += cScore; c++; }
                });
                const cavg = c > 0 ? t / c : 0;
                const alignC = c > 0 ? getCandidateIssueAlignment(avg, cavg) : "#C9C9C9";
                styleCache.candidate_issue_alignment[abbr].average[cIdx] = { fill: alignC, hoverFill: darkenColor(alignC), alignment: c > 0 ? Math.abs(avg - cavg) : 999 };
              });
            }
          }

          styleCache.tipping_point[abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" };
          styleCache.coalition_builder[abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" };
          styleCache.candidate_strength[abbr] = {};
          const tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
          getActiveCandidates().forEach((cand, idx) => {
            const cr = sr.result.find(r => r.candidate === cand.pk), cd = candidateMaxPercentages[cand.pk];
            const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === cand.pk);
            const nAvg = nr && tot > 0 ? nr.popular_votes / tot : 0;
            if (cr) {
              const pc = blendPerformanceColor(cand.fields.color_hex, cr.percent, cd);
              const rpc = blendRelativePerformanceColor(cand.fields.color_hex, cr.percent - nAvg, nAvg);
              styleCache.candidate_strength[abbr][idx] = { fill: pc, hoverFill: darkenColor(pc), relativeFill: rpc, relativeHoverFill: darkenColor(rpc) };
            } else styleCache.candidate_strength[abbr][idx] = { fill: "#EEEEEE", hoverFill: "#DDDDDD", relativeFill: "#EEEEEE", relativeHoverFill: "#DDDDDD" };
          });
        }
      } else {
        ['solid', 'margins', 'competitiveness', 'turnout_change', 'vote_share', 'coalition_builder'].forEach(k => styleCache[k][abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" });
        styleCache.candidate_strength[abbr] = {}; getActiveCandidates().forEach((_, i) => styleCache.candidate_strength[abbr][i] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" });
      }
      styleCache.candidate_combiner[abbr] = { fill: "#C9C9C9", hoverFill: "#AAAAAA" };
    });
  }

  function processStateUpdateQueue() {
    if (!stateUpdateQueue.length) return;
    if (window._isExporting) {
      stateUpdateQueue.forEach(u => u.shape.attr('fill', u.fill));
      stateUpdateQueue.length = 0;
      return;
    }
    if (animationFrameRequested) return;
    animationFrameRequested = true;
    requestAnimationFrame(() => {
      stateUpdateQueue.forEach(u => {
        u.shape.attr('fill', u.fill);
        if (typeof u.shape.data === 'function') { u.shape.data('originalFill', u.fill); u.shape.data('hoverFill', u.hoverFill); }
      });
      stateUpdateQueue.length = 0; animationFrameRequested = false;
    });
  }

  function calculateTippingPointPath() {
    const cand = getActiveCandidates()[selectedCandidateIndex];
    if (!cand) return null;
    const thresh = campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270;
    const cEV = campaignTrail_temp.final_overall_results.find(r => r.candidate === cand.pk)?.electoral_votes || 0;
    if (cEV >= thresh) return null;
    const needed = thresh - cEV;
    const avail = campaignTrail_temp.final_state_results.filter(sr => sr.result_time <= 500 && sr.result.length >= 2 && sr.result[0].candidate !== cand.pk).map(sr => {
      const st = campaignTrail_temp.states_json.find(s => s.pk === sr.state);
      const def = sr.result[0].percent - (sr.result.find(r => r.candidate === cand.pk)?.percent || 0);
      return st ? { abbr: sr.abbr, stateId: sr.state, electoralVotes: st.fields.electoral_votes, deficit: def } : null;
    }).filter(Boolean).sort((a, b) => a.deficit - b.deficit);

    let run = 0, path = [], tip = null;
    for (const s of avail) {
      if (run >= needed) break;
      s.pathPosition = path.length + 1; s.isRequired = true; path.push(s); run += s.electoralVotes;
      if (run >= needed && !tip) tip = s.abbr;
    }
    return { candidate: cand, path, currentEVs: cEV, neededEVs: needed, totalPathEVs: run, tippingPointState: tip };
  }

  function getTippingPointColor(pos, req, def, len, hex) {
    const [r, g, b] = hexToRgb(hex);
    const p = r > Math.max(g, b) + 50 ? ["#8B0000", "#B22222", "#DC143C", "#FF4500", "#FF6347", "#FFA500", "#FFD700"] :
      b > Math.max(r, g) + 50 ? ["#000080", "#0000CD", "#4169E1", "#6A5ACD", "#8A2BE2", "#DA70D6", "#DDA0DD"] :
        g > Math.max(r, b) + 50 ? ["#006400", "#228B22", "#32CD32", "#00CED1", "#40E0D0", "#48D1CC", "#AFEEEE"] :
          ["#4B0082", "#800080", "#9932CC", "#BA55D3", "#DA70D6", "#DDA0DD", "#E6E6FA"];
    let idx = len <= 5 ? Math.min(pos - 1, 4) : len <= 10 ? Math.min(Math.floor((pos - 1) * (6 / (len - 1))), 6) :
      pos <= 3 ? pos - 1 : pos <= Math.ceil(len * 0.3) ? 3 : pos <= Math.ceil(len * 0.6) ? 4 : pos <= Math.ceil(len * 0.8) ? 5 : 6;
    return p[idx];
  }

  function updateMapStyles() {
    const map = $('#map_container').data('plugin-usmap');
    if (!map?.stateShapes) return;
    let s = {};
    const cands = getActiveCandidates();
    switch (currentMode) {
      case VISUALIZATION_MODES.MARGINS: s = styleCache.margins; break;
      case VISUALIZATION_MODES.CANDIDATE_STRENGTH:
        for (const a in styleCache.candidate_strength) {
          const d = styleCache.candidate_strength[a][selectedCandidateIndex];
          s[a] = d ? { fill: candidatePerformanceMode === 'relative' ? d.relativeFill : d.fill, hoverFill: candidatePerformanceMode === 'relative' ? d.relativeHoverFill : d.hoverFill } : { fill: "#EEEEEE", hoverFill: "#DDDDDD" };
        } break;
      case VISUALIZATION_MODES.COMPETITIVENESS: s = styleCache.competitiveness; break;
      case VISUALIZATION_MODES.TURNOUT_CHANGE: s = styleCache.turnout_change; break;
      case VISUALIZATION_MODES.VOTE_SHARE: s = styleCache.vote_share; break;
      case VISUALIZATION_MODES.ISSUE_STANCE:
        for (const a in styleCache.issue_stance) s[a] = styleCache.issue_stance[a][showAverageIssueStance ? 'average' : selectedIssueIndex] || { fill: "#EEEEEE", hoverFill: "#DDDDDD" }; break;
      case VISUALIZATION_MODES.ISSUE_WEIGHT:
        for (const a in styleCache.issue_weight) s[a] = showAverageIssueStance ? { fill: "#C9C9C9", hoverFill: "#AAAAAA" } : (styleCache.issue_weight[a][selectedIssueIndex] || { fill: "#EEEEEE", hoverFill: "#DDDDDD" }); break;
      case VISUALIZATION_MODES.CANDIDATE_ISSUE_ALIGNMENT:
        for (const a in styleCache.candidate_issue_alignment) {
          if (alignmentComparisonMode === 'comparison') {
            let bA = 999, bC = -1, bHex = "#EEEEEE";
            selectedComparisonCandidates.forEach(i => {
              const d = styleCache.candidate_issue_alignment[a]?.[showAverageIssueStance ? 'average' : selectedIssueIndex]?.[i];
              if (d && d.alignment < bA) { bA = d.alignment; bC = i; bHex = cands[i].fields.color_hex; }
            });
            if (bC !== -1) {
              const c = rgbToHex(...interpolateColor(hexToRgb(bHex), [255, 255, 255], 0.1 + Math.min(bA / 2.0, 1.0) * 0.8));
              s[a] = { fill: c, hoverFill: darkenColor(c) };
            } else s[a] = { fill: "#EEEEEE", hoverFill: "#DDDDDD" };
          } else {
            const d = styleCache.candidate_issue_alignment[a]?.[showAverageIssueStance ? 'average' : selectedIssueIndex]?.[selectedAlignmentCandidateIndex];
            s[a] = d && d.alignment < 999 ? d : { fill: "#EEEEEE", hoverFill: "#DDDDDD" };
          }
        } break;
      case VISUALIZATION_MODES.TIPPING_POINT:
        const tp = calculateTippingPointPath();
        for (const a in styleCache.tipping_point) s[a] = { fill: "#E0E0E0", hoverFill: "#D0D0D0" };
        if (tp) {
          campaignTrail_temp.final_state_results.forEach(r => { if (r.result_time <= 500 && r.result[0]?.candidate === tp.candidate.pk) s[r.abbr] = { fill: tp.candidate.fields.color_hex, hoverFill: darkenColor(tp.candidate.fields.color_hex) }; });
          tp.path.forEach(st => { const c = getTippingPointColor(st.pathPosition, st.isRequired, st.deficit, tp.path.length, tp.candidate.fields.color_hex); if (c) s[st.abbr] = { fill: c, hoverFill: darkenColor(c) }; });
        } else s = styleCache.solid; break;
      case VISUALIZATION_MODES.COALITION_BUILDER:
        coalitionResults = calculateCoalitionResults(coalitionCandidateIndex, coalitionVoteShare);
        for (const a in coalitionResults.states) {
          const d = coalitionResults.states[a], win = cands.find(c => c.pk === d.newWinner);
          if (win) {
            const m = d.newResults.length >= 2 ? d.newResults[0].percent - d.newResults[1].percent : d.newResults[0].percent;
            if (coalitionMode === 'solid') s[a] = { fill: win.fields.color_hex, hoverFill: darkenColor(win.fields.color_hex) };
            else if (coalitionMode === 'margins') { const mc = blendMarginColor(win.fields.color_hex, m); s[a] = { fill: mc, hoverFill: darkenColor(mc) }; }
            else { const t = cands[coalitionCandidateIndex], tr = d.newResults.find(r => r.candidate === t.pk), pc = blendPerformanceColor(t.fields.color_hex, tr ? tr.percent : 0, candidateMaxPercentages[t.pk]); s[a] = { fill: pc, hoverFill: darkenColor(pc) }; }
          } else s[a] = { fill: "#E0E0E0", hoverFill: "#D0D0D0" };
        } break;
      case VISUALIZATION_MODES.CANDIDATE_COMBINER:
        if (headToHeadMode) {
          headToHeadResults = calculateHeadToHeadResults(headToHeadTeam1Index1, headToHeadTeam1Index2, headToHeadTeam2Index1, headToHeadTeam2Index2);
          campaignTrail_temp.final_state_results.forEach(r => {
            const d = headToHeadResults.states[r.abbr];
            if (d) { const c = blendMarginColor(cands[d.team1Wins ? headToHeadTeam1Index1 : headToHeadTeam2Index1].fields.color_hex, d.margin); s[r.abbr] = { fill: c, hoverFill: darkenColor(c) }; }
            else s[r.abbr] = { fill: "#E0E0E0", hoverFill: "#D0D0D0" };
          });
        } else {
          combinerResults = calculateCombinerResults(combinedCandidateIndex1, combinedCandidateIndex2, combinedCandidateIndex3);
          campaignTrail_temp.final_state_results.forEach(r => {
            const d = combinerResults.states[r.abbr];
            if (d?.newWinner) { const win = cands.find(c => c.pk === d.newWinner); if (win) { const mc = blendMarginColor(win.fields.color_hex, d.projectedMargin); s[r.abbr] = { fill: mc, hoverFill: darkenColor(mc) }; } }
            else { const win = cands.find(c => c.pk === r.result[0]?.candidate); if (win) s[r.abbr] = { fill: win.fields.color_hex, hoverFill: darkenColor(win.fields.color_hex) }; }
          });
        } break;
      case VISUALIZATION_MODES.SENATE_RACES:
        const sm = window.currentSenateMode || 'solid';
        for (const a in styleCache.senate_races) {
          const d = styleCache.senate_races[a];
          s[a] = sm === 'margins' ? { fill: d.marginFill, hoverFill: d.marginHoverFill } : sm === 'holds_gains' ? { fill: d.holdsGainsFill, hoverFill: d.holdsGainsHoverFill } : { fill: d.solidFill, hoverFill: d.solidHoverFill };
        }
        for (const a in styleCache.solid) if (!s[a]) s[a] = { fill: "#E0E0E0", hoverFill: "#D0D0D0" }; break;
      case VISUALIZATION_MODES.HOUSE_COMPOSITION: s = styleCache.house_composition; break;
      default: s = styleCache.solid;
    }

    stateUpdateQueue.length = 0;
    for (const a in s) if (map.stateShapes[a]) stateUpdateQueue.push({ shape: map.stateShapes[a], fill: s[a]?.fill || "#C9C9C9", hoverFill: s[a]?.hoverFill || darkenColor(s[a]?.fill || "#C9C9C9") });
    processStateUpdateQueue();
  }

  function createSolidLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Winner' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const items = getTopCandidates().map(c => ({
      color: c.candidate.fields.color_hex,
      label: c.candidate.fields.last_name
    }));
    f.appendChild(makeLegendTable(items));
    return cr('div', {}, {}, [f]);
  }

  function createMarginLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Margin of victory' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse' });
    const ranges = [{ l: ">15% (Safe)", m: 0.20 }, { l: "10-15% (Solid)", m: 0.12 }, { l: "5-10% (Likely)", m: 0.07 }, { l: "1-5% (Lean)", m: 0.03 }, { l: "<1% (Tossup)", m: 0.005 }];
    const tops = getTopCandidates();
    tops.forEach(({ candidate: c, pk }, idx) => {
      const nr = t.insertRow(), nc = nr.insertCell(); nc.colSpan = 2; nc.style.padding = '5px 3px';
      nc.appendChild(cr('span', {}, { display: 'inline-block', width: '12px', height: '12px', backgroundColor: c.fields.color_hex, marginRight: '4px', border: '1px solid #999', verticalAlign: 'bottom' }));
      nc.appendChild(document.createTextNode(c.fields.last_name)); nc.style.fontWeight = 'bold';
      ranges.forEach(r => {
        const row = t.insertRow(), cc = row.insertCell(); Object.assign(cc.style, { width: '14px', height: '12px', backgroundColor: blendMarginColor(c.fields.color_hex, r.m), border: '1px solid #ddd' });
        const lc = row.insertCell(); lc.textContent = r.l; Object.assign(lc.style, { paddingLeft: '6px', fontSize: '10px' });
      });
      if (idx !== tops.length - 1) { const sr = t.insertRow(), sc = sr.insertCell(); sc.colSpan = 2; sc.style.height = '5px'; }
    });
    f.appendChild(t);
    return cr('div', {}, { paddingRight: '5px' }, [f]);
  }

  function createPerformanceLegend(cIdx) {
    const c = getActiveCandidates()[cIdx]; if (!c) return null;
    const d = candidateMaxPercentages[c.pk]; if (!d) return null;
    const th = getPerformanceThresholds(c.pk), f = document.createDocumentFragment(), fmt = v => v >= 0.01 ? Math.round(v * 100) + '%' : (v * 100).toFixed(1) + '%';
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} performance` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { textContent: `Best: ${fmt(d.max)} | Avg: ${fmt(d.avg)}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(cr('div', { textContent: 'Darker = higher performance | Lighter = lower performance' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#777', fontStyle: 'italic' }));
    const t = makeLegendTable(th.map((v, i) => ({
      color: blendPerformanceColor(c.fields.color_hex, i === 0 ? v : i === th.length - 1 ? v * 0.5 : (v + th[i - 1]) / 2, d),
      label: i === 0 ? `${fmt(v)}+` : i === th.length - 1 ? `Up to ${fmt(th[i - 1])}` : `${fmt(v)} - ${fmt(th[i - 1])}`
    })));
    f.appendChild(t);
    const dcRes = campaignTrail_temp.final_state_results.find(r => r.abbr === "DC")?.result.find(r => r.candidate === c.pk);
    if (dcRes) f.appendChild(cr('div', { textContent: `DC is ignored (${(dcRes.percent * 100).toFixed(1)}%)` }, { fontSize: '9px', marginTop: '5px', textAlign: 'center', color: '#777', fontStyle: 'italic' }));
    return cr('div', {}, {}, [f]);
  }

  function createRelativePerformanceLegend(cIdx) {
    const c = getActiveCandidates()[cIdx]; if (!c) return null;
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} vs National average` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === c.pk), tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
    const avg = nr && tot > 0 ? nr.popular_votes / tot : 0;
    f.appendChild(cr('div', { textContent: `National average: ${(avg * 100).toFixed(1)}%` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    let b = -1, w = 1, bS = '', wS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      const cr = r.result.find(x => x.candidate === c.pk);
      if (cr) { const rel = cr.percent - avg; if (rel > b) { b = rel; bS = r.abbr; } if (rel < w) { w = rel; wS = r.abbr; } }
    });
    f.appendChild(cr('div', { textContent: `Best: ${bS} (+${(b * 100).toFixed(1)}%) | Worst: ${wS} (${(w * 100).toFixed(1)}%)` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#666' }));
    const ranges = avg < 0.10 ? [
      { l: "2x+ national avg", r: avg * 2.0 }, { l: "1.5-2x national", r: avg * 0.75 }, { l: "1.2-1.5x national", r: avg * 0.35 },
      { l: "0.8-1.2x national", r: 0 }, { l: "0.5-0.8x national", r: -avg * 0.4 }, { l: "0.2-0.5x national", r: -avg * 0.7 }, { l: "<0.2x national", r: -avg * 0.9 }
    ] : [
      { l: "+15%+", r: 0.18 }, { l: "+10 to +15%", r: 0.125 }, { l: "+5 to +10% ", r: 0.075 }, { l: "+2 to +5%", r: 0.035 },
      { l: "-2 to +2%", r: 0 }, { l: "-2 to -5%", r: -0.035 }, { l: "-5 to -10%", r: -0.075 }, { l: "-10 to -15%", r: -0.125 }, { l: "-15%+", r: -0.18 }
    ];
    f.appendChild(makeLegendTable(ranges.map(r => ({ color: blendRelativePerformanceColor(c.fields.color_hex, r.r, avg), label: r.l }))));
    return cr('div', {}, {}, [f]);
  }

  function createCompetitivenessLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Race competitiveness' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    let mC = { state: '', m: 1 }, lC = { state: '', m: 0 };
    campaignTrail_temp.final_state_results.forEach(r => {
      if (r.result_time <= 500 && r.result.length >= 2) {
        const m = r.result[0].percent - r.result[1].percent;
        if (m < mC.m) mC = { state: r.abbr, m };
        if (m > lC.m) lC = { state: r.abbr, m };
      }
    });
    f.appendChild(cr('div', { textContent: `Most competitive: ${mC.state} | Least: ${lC.state}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(makeLegendTable([
      { color: "#FF0000", label: "<1% (Tossup)" }, { color: "#FF3300", label: "1-2.5% (Very Close)" }, { color: "#FF6600", label: "2.5-5% (Close)" },
      { color: "#FF9900", label: "5-7.5% (Lean)" }, { color: "#FFCC00", label: "7.5-10% (Likely)" }, { color: "#FFFF00", label: "10-15% (Safe)" },
      { color: "#AADD00", label: "15-20% (Very Safe)" }, { color: "#55BB00", label: "20-30% (Solid)" }, { color: "#0000FF", label: ">30% (Landslide)" }
    ]));
    return cr('div', {}, {}, [f]);
  }

  function createTurnoutChangeLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Turnout change' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { textContent: campaignTrail_temp.TurnoutSystem ? '(% change from baseline turnout)' : '(estimated from results)' }, { fontSize: '9px', marginBottom: '5px', color: '#777', textAlign: 'center' }));
    f.appendChild(makeLegendTable([
      { color: "#006400", label: ">10% (Major increase)" }, { color: "#228B22", label: "7.5-10% (Large increase)" }, { color: "#2E8B57", label: "5-7.5% (Significant)" },
      { color: "#3CB371", label: "2.5-5% (Moderate)" }, { color: "#90EE90", label: "1-2.5% (Minor increase)" }, { color: "#F5F5F5", label: "±1% (Minimal change)" },
      { color: "#FFA07A", label: "-1 to -2.5% (Minor drop)" }, { color: "#FF6347", label: "-2.5 to -5% (Moderate)" }, { color: "#FF0000", label: "-5 to -7.5% (Significant)" },
      { color: "#B22222", label: "-7.5 to -10% (Large drop)" }, { color: "#8B0000", label: ">10% (Major decrease)" }
    ]));
    return cr('div', {}, {}, [f]);
  }

  function createCoalitionBuilderLegend() {
    if (!coalitionResults?.states) return null;
    const c = getActiveCandidates()[coalitionCandidateIndex]; if (!c) return null;
    const f = document.createDocumentFragment();
    const oCnt = coalitionResults.overrideCount || 0;
    const nTxt = oCnt > 0 ? `Natl: ${(coalitionResults.newNatPct * 100).toFixed(1)}% (${oCnt} override${oCnt > 1 ? 's' : ''})` : `Natl: ${Math.round(coalitionVoteShare * 100)}%`;
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} coalition - ${nTxt}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));

    const tEV = coalitionResults.totalElectoralVotes, win = tEV >= (campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270);
    let fS = 0, lS = 0, fmt = v => v >= 0.01 ? Math.round(v * 100) + '%' : (v * 100).toFixed(1) + '%';
    for (const a in coalitionResults.states) {
      const d = coalitionResults.states[a], oW = campaignTrail_temp.final_state_results.find(r => r.abbr === a)?.result[0]?.candidate;
      if (d.wouldWin && oW !== c.pk) fS++; else if (!d.wouldWin && oW === c.pk) lS++;
    }
    f.appendChild(cr('div', { textContent: `Electoral votes: ${tEV}/${campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270}${fS > 0 ? ` | Flipped: ${fS}` : ''}${lS > 0 ? ` | Lost: ${lS}` : ''}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: win ? '#006400' : '#8B0000', fontWeight: 'bold' }));
    const net = Object.values(coalitionResults.states).filter(s => s.wouldWin).length - campaignTrail_temp.final_state_results.filter(r => r.result_time <= 500 && r.result[0]?.candidate === c.pk).length;
    f.appendChild(cr('div', { textContent: net > 0 ? `Flips ${net} states from current results` : net < 0 ? `Loses ${Math.abs(net)} currently won states` : 'Same states as current results' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));

    if (coalitionMode === 'performance') {
      const pVs = Object.values(coalitionResults.states).map(s => s.newVoteShare);
      const cD = { max: Math.max(...pVs), min: Math.min(...pVs), avg: pVs.reduce((a, b) => a + b, 0) / pVs.length, p10: calculatePercentile(pVs, 10), p90: calculatePercentile(pVs, 90), percentiles: pVs.sort((a, b) => a - b) };
      const th = getCoalitionPerformanceThresholds(cD);
      f.appendChild(cr('div', { textContent: `Coalition best: ${fmt(cD.max)} | Avg: ${fmt(cD.avg)}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
      f.appendChild(makeLegendTable(th.map((v, i) => ({ color: blendPerformanceColor(c.fields.color_hex, v, cD), label: i === 0 ? `${fmt(v)}+` : i === th.length - 1 ? `Up to ${fmt(v)}` : `${fmt(v)} - ${fmt(th[i - 1])}` }))));
    } else if (coalitionMode === 'solid') {
      f.appendChild(makeLegendTable([{ color: c.fields.color_hex, label: `${c.fields.last_name} wins` }]));
    } else {
      f.appendChild(makeLegendTable([
        { color: blendMarginColor(c.fields.color_hex, 0.20), label: ">15% (Safe)" }, { color: blendMarginColor(c.fields.color_hex, 0.12), label: "10-15% (Solid)" },
        { color: blendMarginColor(c.fields.color_hex, 0.07), label: "5-10% (Likely)" }, { color: blendMarginColor(c.fields.color_hex, 0.03), label: "1-5% (Lean)" },
        { color: blendMarginColor(c.fields.color_hex, 0.005), label: "<1% (Tossup)" }, { color: "#E0E0E0", label: "Does not win" }
      ]));
    }
    return cr('div', {}, {}, [f]);
  }

  function createVoteShareLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'Winner vote share' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    let tV = 0, cV = 0, wW = { s: 1.0, st: '' };
    const cvs = {};
    campaignTrail_temp.final_state_results.forEach(r => {
      if (r.result_time <= 500 && r.result.length > 0) {
        const v = r.result[0].percent, c = r.result[0].candidate;
        tV += v; cV++;
        if (v < wW.s) wW = { s: v, st: r.abbr };
        (cvs[c] = cvs[c] || []).push(v);
      }
    });
    f.appendChild(cr('div', { textContent: cV > 0 ? `Average winner share: ${Math.round(tV / cV * 100)}% | Weakest win: ${wW.st} (${Math.round(wW.s * 100)}%)` : 'No results' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse' });
    const ranges = [{ min: 0.9, max: 1, l: "90-100%", m: 0.95 }, { min: 0.8, max: 0.9, l: "80-90%", m: 0.85 }, { min: 0.7, max: 0.8, l: "70-80%", m: 0.75 }, { min: 0.6, max: 0.7, l: "60-70%", m: 0.65 }, { min: 0.5, max: 0.6, l: "50-60%", m: 0.55 }, { min: 0.4, max: 0.5, l: "40-50%", m: 0.45 }, { min: 0.3, max: 0.4, l: "30-40%", m: 0.35 }, { min: 0.2, max: 0.3, l: "20-30%", m: 0.25 }, { min: 0.1, max: 0.2, l: "10-20%", m: 0.15 }, { min: 0, max: 0.1, l: "0-10%", m: 0.05 }];
    const tops = getTopCandidates();
    tops.forEach(({ candidate: c, pk }, idx) => {
      if (!cvs[pk]?.length) return;
      const nr = t.insertRow(), nc = nr.insertCell(); nc.colSpan = 2; nc.style.padding = '4px 0 2px';
      nc.appendChild(cr('span', {}, { display: 'inline-block', width: '12px', height: '12px', backgroundColor: c.fields.color_hex, marginRight: '4px', border: '1px solid #999', verticalAlign: 'bottom' }));
      nc.appendChild(document.createTextNode(c.fields.last_name)); nc.style.fontWeight = 'bold';
      ranges.filter(r => cvs[pk].some(s => r.max === 1 ? s >= r.min : s >= r.min && s < r.max)).forEach(r => {
        const row = t.insertRow(), cc = row.insertCell(); Object.assign(cc.style, { width: '14px', height: '12px', backgroundColor: blendVoteShareColor(c.fields.color_hex, r.m), border: '1px solid #ddd' });
        const lc = row.insertCell(); lc.textContent = r.l; Object.assign(lc.style, { paddingLeft: '6px', fontSize: '10px' });
      });
      if (idx !== tops.length - 1) { const sr = t.insertRow(), sc = sr.insertCell(); sc.colSpan = 2; sc.style.height = '5px'; }
    });
    f.appendChild(t);
    return cr('div', {}, { paddingRight: '5px' }, [f]);
  }

  function getLegendNode(mode) {
    const lFn = {
      [VISUALIZATION_MODES.SOLID]: createSolidLegend,
      [VISUALIZATION_MODES.MARGINS]: createMarginLegend,
      [VISUALIZATION_MODES.CANDIDATE_STRENGTH]: () => candidatePerformanceMode === 'relative' ? createRelativePerformanceLegend(selectedCandidateIndex) : createPerformanceLegend(selectedCandidateIndex),
      [VISUALIZATION_MODES.COMPETITIVENESS]: createCompetitivenessLegend,
      [VISUALIZATION_MODES.TURNOUT_CHANGE]: createTurnoutChangeLegend,
      [VISUALIZATION_MODES.VOTE_SHARE]: createVoteShareLegend,
      [VISUALIZATION_MODES.ISSUE_STANCE]: () => createIssueStanceLegend(selectedIssueIndex),
      [VISUALIZATION_MODES.ISSUE_WEIGHT]: () => createIssueWeightLegend(selectedIssueIndex),
      [VISUALIZATION_MODES.CANDIDATE_ISSUE_ALIGNMENT]: () => alignmentComparisonMode === 'comparison' ? createComparisonAlignmentLegend(selectedIssueIndex) : createCandidateIssueAlignmentLegend(selectedIssueIndex, selectedAlignmentCandidateIndex),
      [VISUALIZATION_MODES.COALITION_BUILDER]: createCoalitionBuilderLegend,
      [VISUALIZATION_MODES.CANDIDATE_COMBINER]: () => headToHeadMode ? createHeadToHeadLegend() : createCandidateCombinerLegend(),
      [VISUALIZATION_MODES.TIPPING_POINT]: createTippingPointLegend,
      [VISUALIZATION_MODES.SENATE_RACES]: createSenateRacesLegend,
      [VISUALIZATION_MODES.HOUSE_COMPOSITION]: createHouseCompositionLegend
    }[mode];
    return lFn ? lFn() : null;
  }

  function openExportDialog() {
    if (document.getElementById('export_modal')) return;

    const modal = cr('div', { id: 'export_modal' }, { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.3)', zIndex: '10005', width: '300px' });
    modal.appendChild(cr('h3', { textContent: 'Export map(s)' }, { marginTop: '0', textAlign: 'center', fontFamily: 'sans-serif' }));
    modal.appendChild(cr('p', { textContent: 'Select map modes to combine into a single image grid:' }, { fontSize: '13px', color: '#555', marginBottom: '10px', fontFamily: 'sans-serif' }));

    const opts = [
      { v: 'solid', t: 'Solid colors' }, { v: 'margins', t: 'Margin of victory' },
      { v: 'vote_share', t: 'Winner vote share' }, { v: 'candidate_strength', t: 'Candidate performance' },
      { v: 'competitiveness', t: 'Race competitiveness' }, { v: 'turnout_change', t: 'Turnout change' }
    ];

    const checks = [];
    opts.forEach(o => {
      const lbl = cr('label', {}, { display: 'block', marginBottom: '4px', fontSize: '13px', cursor: 'pointer', fontFamily: 'sans-serif' });
      const cb = cr('input', { type: 'checkbox', value: o.v, checked: true }, { marginRight: '6px' });
      lbl.appendChild(cb);
      lbl.appendChild(document.createTextNode(o.t));
      checks.push({ cb, ...o });
      modal.appendChild(lbl);
    });

    const btnContainer = cr('div', {}, { display: 'flex', justifyContent: 'space-between', marginTop: '15px' });
    const cancelBtn = cr('button', { textContent: 'Cancel' }, { padding: '6px 10px', cursor: 'pointer', background: '#ccc', border: 'none', borderRadius: '3px' });
    cancelBtn.addEventListener('click', () => modal.remove());

    const startBtn = cr('button', { textContent: 'Generate grid' }, { padding: '6px 10px', cursor: 'pointer', background: '#007acc', color: 'white', border: 'none', borderRadius: '3px', fontWeight: 'bold' });
    startBtn.addEventListener('click', async () => {
      const selected = checks.filter(c => c.cb.checked);
      if (!selected.length) { alert('Please select at least one map mode.'); return; }
      startBtn.textContent = 'Generating...';
      startBtn.disabled = true;
      cancelBtn.disabled = true;
      await runExport(selected);
      modal.remove();
    });

    btnContainer.appendChild(cancelBtn);
    btnContainer.appendChild(startBtn);
    modal.appendChild(btnContainer);

    document.body.appendChild(modal);
  }

  async function runExport(selectedModes) {
    if (!window.html2canvas) {
      await new Promise(res => {
        const s = document.createElement('script');
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
        s.onload = res;
        document.head.appendChild(s);
      });
    }

    const origMode = currentMode;
    const n = selectedModes.length;
    let cols = 1;
    if (n === 2 || n === 4) cols = 2;
    else if (n >= 3) cols = 3;

    const exportStage = cr('div', { id: 'export_stage' }, {
      position: 'absolute', top: '-9999px', left: '-9999px',
      display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: '30px', background: '#eaeaea', padding: '30px', zIndex: -1
    });
    document.body.appendChild(exportStage);

    window._isExporting = true;

    for (let i = 0; i < selectedModes.length; i++) {
      const mode = selectedModes[i];
      currentMode = mode.v;

      updateMapStyles();
      updateLegend();

      const cell = cr('div', {}, {
        background: 'white', padding: '20px', borderRadius: '8px',
        boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'sans-serif'
      });

      cell.appendChild(cr('h2', { textContent: mode.t }, { margin: '0 0 15px 0', fontSize: '22px', color: '#333' }));

      const row = cr('div', {}, { display: 'flex', gap: '0px', alignItems: 'center' });

      const origMap = document.getElementById('map_container');
      const cloneMap = origMap.cloneNode(true);
      cloneMap.id = '';
      Object.assign(cloneMap.style, { width: '700px', height: '450px', position: 'relative', margin: '0', padding: '0' });
      row.appendChild(cloneMap);

      const legWrap = cr('div', {}, { position: 'relative', zIndex: '100', width: '200px', background: '#fcfcfc', border: '1px solid #ddd', padding: '12px', borderRadius: '4px', boxSizing: 'border-box' });
      const spec = getLegendNode(mode.v);
      if (spec) legWrap.appendChild(spec);
      row.appendChild(legWrap);

      cell.appendChild(row);
      exportStage.appendChild(cell);
    }

    await new Promise(r => setTimeout(r, 100));

    const canvas = await html2canvas(exportStage, { scale: 2, useCORS: true, logging: false, backgroundColor: '#eaeaea' });

    const link = document.createElement('a');
    link.download = `Election_Maps_Grid_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    exportStage.remove();
    window._isExporting = false;
    currentMode = origMode;
    const sel = document.getElementById('visualization_mode');
    if (sel) sel.value = origMode;

    updateControls();
    updateMapStyles();
    updateLegend();
  }

  function updateControls() {
    let ctrl = document.getElementById('map_controls');

    if (ctrl && !document.getElementById('grid_export_btn')) {
      ctrl.remove();
      ctrl = null;
    }

    if (ctrl) {
      const t = (id, cond) => { const el = document.getElementById(id); if (el) el.style.display = cond ? 'block' : 'none'; };
      t('senate_controls_container', currentMode === VISUALIZATION_MODES.SENATE_RACES);
      t('candidate_selector_container', currentMode === VISUALIZATION_MODES.CANDIDATE_STRENGTH);
      t('coalition_controls_container', currentMode === VISUALIZATION_MODES.COALITION_BUILDER);
      t('combiner_controls_container', currentMode === VISUALIZATION_MODES.CANDIDATE_COMBINER);
      t('tipping_point_controls_container', currentMode === VISUALIZATION_MODES.TIPPING_POINT);
      const isIss = ['issue_stance', 'issue_weight', 'candidate_issue_alignment'].includes(currentMode);
      t('issue_selector_container', isIss);
      if (isIss) { t('alignment_candidate_container', currentMode === VISUALIZATION_MODES.CANDIDATE_ISSUE_ALIGNMENT); t('single_alignment_container', alignmentComparisonMode === 'single'); t('comparison_alignment_container', alignmentComparisonMode === 'comparison'); }
      const ms = document.getElementById('visualization_mode'); if (ms && ms.value !== currentMode) ms.value = currentMode;
      return;
    }

    ctrl = cr('div', { id: 'map_controls' }, { position: 'absolute', background: 'rgba(255, 255, 255, 0.92)', border: '1px solid #aaa', padding: '8px', borderRadius: '4px', boxShadow: '0 1px 4px rgba(0,0,0,0.2)', zIndex: '1000', width: '180px' });
    const cont = document.querySelector('.container'), mapC = document.getElementById('map_container');
    const sT = document.documentElement.scrollTop || document.body.scrollTop;
    if (cont && mapC) { const cR = cont.getBoundingClientRect(), mR = mapC.getBoundingClientRect(); ctrl.style.left = Math.max(20, cR.left - 200) + 'px'; ctrl.style.top = (mR.top + sT) + 'px'; }
    else if (cont) { const cR = cont.getBoundingClientRect(); ctrl.style.left = Math.max(20, cR.left - 200) + 'px'; ctrl.style.top = Math.max(20, cR.top + sT + 200) + 'px'; }
    else { ctrl.style.top = '200px'; ctrl.style.left = '20px'; }

    const frag = document.createDocumentFragment();
    const hnd = cr('div', {}, { height: '20px', marginBottom: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)', borderBottom: '1px solid #ccc', cursor: 'move', marginLeft: '-8px', marginRight: '-8px', marginTop: '-8px', borderRadius: '4px 4px 0 0' }, [cr('span', { textContent: '⋮⋮' }, { color: '#999', fontSize: '12px', letterSpacing: '2px' })]);
    frag.appendChild(hnd);

    let tO; const tU = (d = 10) => { clearTimeout(tO); tO = setTimeout(() => { updateMapStyles(); updateLegend(); }, d); };
    const sel = (id, opts, val, cb) => {
      const s = cr('select', { id }, { width: '100%', padding: '4px', marginBottom: '4px' });
      opts.forEach(o => s.appendChild(cr('option', { value: o.v, textContent: o.t, selected: o.v === val })));
      s.addEventListener('change', cb); return s;
    };

    frag.appendChild(sel('visualization_mode', [
      { v: 'solid', t: 'Solid colors' }, /*{ v: 'senate_races', t: 'Senate results' }, { v: 'house_composition', t: 'House results' },*/
      { v: 'margins', t: 'Margin of victory' }, { v: 'vote_share', t: 'Winner vote share' }, { v: 'candidate_strength', t: 'Candidate performance' },
      { v: 'competitiveness', t: 'Race competitiveness' }, { v: 'turnout_change', t: 'Turnout change' }, { v: 'tipping_point', t: 'Tipping point path' },
      { v: 'issue_stance', t: 'Issue stance' }, { v: 'issue_weight', t: 'Issue importance' }, { v: 'candidate_issue_alignment', t: 'Issue alignment' },
      { v: 'coalition_builder', t: 'Coalition builder' }, { v: 'candidate_combiner', t: 'Candidate combiner' }
    ], currentMode, function () { currentMode = this.value; updateControls(); tU(); }));

    const senDiv = cr('div', { id: 'senate_controls_container' }, { display: 'none', marginBottom: '8px' });
    senDiv.appendChild(sel('senate_mode_selector', [{ v: 'solid', t: 'Solid colors' }, { v: 'margins', t: 'Show margins' }, { v: 'holds_gains', t: 'Holds & gains' }], window.currentSenateMode || 'solid', function () { window.currentSenateMode = this.value; tU(); }));
    frag.appendChild(senDiv);

    const cands = getActiveCandidates();
    const candOpts = cands.map((c, i) => ({ v: i, t: c.fields.last_name }));

    const candDiv = cr('div', { id: 'candidate_selector_container' }, { display: 'none' });
    candDiv.appendChild(sel('candidate_selector', candOpts, selectedCandidateIndex, function () { selectedCandidateIndex = parseInt(this.value); tU(); }));
    const pBtn = cr('button', { textContent: candidatePerformanceMode === 'absolute' ? 'Show relative to national' : 'Show absolute performance' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px', width: '100%', marginTop: '4px' });
    pBtn.addEventListener('click', function () { candidatePerformanceMode = candidatePerformanceMode === 'absolute' ? 'relative' : 'absolute'; this.textContent = candidatePerformanceMode === 'absolute' ? 'Show relative to national' : 'Show absolute performance'; tU(); });
    candDiv.appendChild(pBtn); frag.appendChild(candDiv);

    const coalDiv = cr('div', { id: 'coalition_controls_container' }, { display: 'none', marginBottom: '8px' });
    const cSel = sel('coalition_candidate_selector', candOpts, coalitionCandidateIndex, function () {
      coalitionCandidateIndex = parseInt(this.value);
      coalitionStateOverrides = {};
      const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === cands[coalitionCandidateIndex]?.pk), tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
      coalitionVoteShare = nr && tot > 0 ? nr.popular_votes / tot : 0.35;
      uVL(); tU();
    });

    const stateOpts = [{ v: 'National', t: 'National Swing' }];
    (campaignTrail_temp.states_json || []).sort((a, b) => a.fields.abbr.localeCompare(b.fields.abbr)).forEach(s => stateOpts.push({ v: s.fields.abbr, t: `${s.fields.abbr} - ${s.fields.name}` }));
    const stSel = sel('coalition_state_selector', stateOpts, coalitionTargetState, function () {
      coalitionTargetState = this.value; uVL();
    });

    const slLbl = cr('div', {}, { fontSize: '11px', marginBottom: '3px', textAlign: 'center' });
    const uVL = () => {
      const c = cands[coalitionCandidateIndex];
      const nr = campaignTrail_temp.final_overall_results.find(r => r.candidate === c?.pk), tot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0), actNat = nr && tot > 0 ? nr.popular_votes / tot : 0.35;
      let curV, actV, pre = '';

      if (coalitionTargetState === 'National') {
        if (Math.abs(coalitionVoteShare - 0.5) < 0.01 && !window._coalitionVoteShareSet) { coalitionVoteShare = actNat; window._coalitionVoteShareSet = true; }
        curV = coalitionVoteShare; actV = actNat; pre = 'National';
      } else {
        const sr = campaignTrail_temp.final_state_results.find(r => r.abbr === coalitionTargetState);
        actV = sr ? (sr.result.find(x => x.candidate === c?.pk)?.percent || 0) : 0;
        curV = coalitionStateOverrides[coalitionTargetState] ?? coalitionResults?.states?.[coalitionTargetState]?.newVoteShare ?? actV;
        pre = coalitionTargetState;
      }

      if (vS) vS.value = curV;
      slLbl.innerHTML = `${pre} vote share: `;
      const vD = cr('span', { innerHTML: `${(curV * 100).toFixed(1)}%` }, { cursor: 'pointer', textDecoration: 'underline', color: '#0066cc' });

      vD.addEventListener('click', function (e) {
        e.stopPropagation();
        const inp = cr('input', { type: 'number', min: '0', max: '100', step: '0.1', value: (curV * 100).toFixed(1) }, { width: '50px', fontSize: '11px', textAlign: 'center', position: 'absolute', zIndex: '1001', left: this.getBoundingClientRect().left + 'px', top: this.getBoundingClientRect().top + 'px' });
        document.body.appendChild(inp); inp.focus(); inp.select(); this.style.visibility = 'hidden';
        const fin = (save) => {
          if (save) {
            let v = parseFloat(inp.value);
            if (!isNaN(v)) {
              v = Math.max(0, Math.min(100, v)) / 100;
              if (coalitionTargetState === 'National') { coalitionVoteShare = v; coalitionStateOverrides = {}; }
              else { coalitionStateOverrides[coalitionTargetState] = v; }
              if (vS) vS.value = v;
              uVL(); tU(50);
            }
          }
          vD.style.visibility = 'visible'; if (inp.parentNode) inp.parentNode.removeChild(inp);
        };
        inp.addEventListener('blur', () => fin(true)); inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') fin(true); if (ev.key === 'Escape') fin(false); });
      });
      slLbl.appendChild(vD); slLbl.appendChild(cr('span', { textContent: ` (Actual: ${(actV * 100).toFixed(1)}%)` }));
    };

    const vS = cr('input', { type: 'range', min: '0', max: '1', step: '0.001', value: coalitionVoteShare }, { width: '100%', marginBottom: '4px' });
    vS.addEventListener('input', function () {
      const v = parseFloat(this.value);
      if (coalitionTargetState === 'National') { coalitionVoteShare = v; coalitionStateOverrides = {}; }
      else { coalitionStateOverrides[coalitionTargetState] = v; }
      uVL(); tU(50);
    });

    coalDiv.appendChild(cSel); coalDiv.appendChild(stSel); coalDiv.appendChild(cr('div', {}, { marginBottom: '4px' }, [slLbl])); coalDiv.appendChild(vS);
    coalDiv.appendChild(sel('coalition_mode_selector', [{ v: 'solid', t: 'Solid colors' }, { v: 'margins', t: 'Projected margins' }, { v: 'performance', t: 'Candidate performance' }], coalitionMode, function () { coalitionMode = this.value; tU(); }));
    frag.appendChild(coalDiv);

    const cmbDiv = cr('div', { id: 'combiner_controls_container' }, { display: 'none', marginBottom: '8px' });
    if (cands.length >= 4) {
      const hBtn = cr('button', { textContent: headToHeadMode ? 'Switch to Single Team' : 'Head-to-Head Mode' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: headToHeadMode ? '#e6f3ff' : '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px', width: '100%', marginBottom: '6px' });
      hBtn.addEventListener('click', function () { headToHeadMode = !headToHeadMode; this.textContent = headToHeadMode ? 'Switch to Single Team' : 'Head-to-Head Mode'; this.style.backgroundColor = headToHeadMode ? '#e6f3ff' : '#f0f0f0'; document.getElementById('single_team_container').style.display = headToHeadMode ? 'none' : 'block'; document.getElementById('head_to_head_container').style.display = headToHeadMode ? 'block' : 'none'; tU(); });
      cmbDiv.appendChild(hBtn);
    }
    const sTDiv = cr('div', { id: 'single_team_container' }, { display: headToHeadMode ? 'none' : 'block' });
    const cmBtn = cr('button', { textContent: combinerMode === 'two' ? 'Combine 3 candidates' : 'Combine 2 candidates' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px', width: '100%', marginBottom: '6px' });
    cmBtn.addEventListener('click', function () {
      combinerMode = combinerMode === 'two' ? 'three' : 'two'; this.textContent = combinerMode === 'two' ? 'Combine 3 candidates' : 'Combine 2 candidates'; document.getElementById('combiner_third_container').style.display = combinerMode === 'three' ? 'block' : 'none';
      if (combinerMode === 'two') combinedCandidateIndex3 = -1; else if (combinedCandidateIndex3 === -1) { for (let i = 0; i < cands.length; i++) if (i !== combinedCandidateIndex1 && i !== combinedCandidateIndex2) { combinedCandidateIndex3 = i; document.getElementById('combiner_candidate_selector3').value = i; break; } }
      tU();
    });
    sTDiv.appendChild(cmBtn);
    const lbl = t => cr('div', { textContent: t }, { fontSize: '11px', marginBottom: '3px' });
    sTDiv.appendChild(lbl('Primary candidate:')); sTDiv.appendChild(sel('combiner_candidate_selector1', candOpts, combinedCandidateIndex1, function () { combinedCandidateIndex1 = parseInt(this.value); tU(); }));
    sTDiv.appendChild(lbl('Combine with:')); sTDiv.appendChild(sel('combiner_candidate_selector2', candOpts, combinedCandidateIndex2, function () { combinedCandidateIndex2 = parseInt(this.value); tU(); }));
    const tCDiv = cr('div', { id: 'combiner_third_container' }, { display: combinerMode === 'three' ? 'block' : 'none' }, [lbl('Also combine with:'), sel('combiner_candidate_selector3', candOpts, combinedCandidateIndex3, function () { combinedCandidateIndex3 = parseInt(this.value); tU(); })]);
    sTDiv.appendChild(tCDiv); cmbDiv.appendChild(sTDiv);
    const h2hDiv = cr('div', { id: 'head_to_head_container' }, { display: headToHeadMode ? 'block' : 'none' }, [
      lbl('Team 1:'), sel('head_to_head_team1_candidate1', candOpts, headToHeadTeam1Index1, function () { headToHeadTeam1Index1 = parseInt(this.value); tU(); }), sel('head_to_head_team1_candidate2', candOpts, headToHeadTeam1Index2, function () { headToHeadTeam1Index2 = parseInt(this.value); tU(); }),
      lbl('Team 2:'), sel('head_to_head_team2_candidate1', candOpts, headToHeadTeam2Index1, function () { headToHeadTeam2Index1 = parseInt(this.value); tU(); }), sel('head_to_head_team2_candidate2', candOpts, headToHeadTeam2Index2, function () { headToHeadTeam2Index2 = parseInt(this.value); tU(); })
    ]);
    cmbDiv.appendChild(h2hDiv); frag.appendChild(cmbDiv);

    const tpDiv = cr('div', { id: 'tipping_point_controls_container' }, { display: 'none', marginBottom: '8px' });
    tpDiv.appendChild(cr('label', { textContent: 'Perspective: ' }, { marginRight: '5px', fontSize: '11px' }));
    tpDiv.appendChild(sel('tipping_point_candidate_selector', candOpts, selectedCandidateIndex, function () { selectedCandidateIndex = parseInt(this.value); tU(); }));
    frag.appendChild(tpDiv);

    const issDiv = cr('div', { id: 'issue_selector_container' }, { display: 'none', marginBottom: '8px' });
    const issOpts = (campaignTrail_temp.issues_json || []).map((iss, i) => ({ v: i, t: iss.fields.name }));
    issOpts.push({ v: 'average', t: 'Average of all issues' });
    issDiv.appendChild(sel('issue_selector', issOpts, showAverageIssueStance ? 'average' : selectedIssueIndex, function () { if (this.value === 'average') { showAverageIssueStance = true; selectedIssueIndex = 0; } else { showAverageIssueStance = false; selectedIssueIndex = parseInt(this.value); } tU(); }));

    const aCDiv = cr('div', { id: 'alignment_candidate_container' }, { display: 'none' });
    const aBtn = cr('button', { textContent: alignmentComparisonMode === 'single' ? 'Compare multiple' : 'Single view' }, { fontSize: '10px', padding: '2px 8px', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ccc', borderRadius: '3px' });
    aBtn.addEventListener('click', function () { alignmentComparisonMode = alignmentComparisonMode === 'single' ? 'comparison' : 'single'; this.textContent = alignmentComparisonMode === 'single' ? 'Compare multiple' : 'Single view'; document.getElementById('single_alignment_container').style.display = alignmentComparisonMode === 'single' ? 'block' : 'none'; document.getElementById('comparison_alignment_container').style.display = alignmentComparisonMode === 'comparison' ? 'block' : 'none'; tU(); });
    aCDiv.appendChild(cr('div', {}, { marginBottom: '4px', textAlign: 'center' }, [aBtn]));
    aCDiv.appendChild(cr('div', { id: 'single_alignment_container' }, { display: alignmentComparisonMode === 'single' ? 'block' : 'none' }, [sel('alignment_candidate_selector', cands.map((c, i) => ({ v: i, t: c.fields.last_name + ' alignment' })), selectedAlignmentCandidateIndex, function () { selectedAlignmentCandidateIndex = parseInt(this.value); tU(); })]));

    const cmpDiv = cr('div', { id: 'comparison_alignment_container' }, { display: alignmentComparisonMode === 'comparison' ? 'block' : 'none', fontSize: '10px' }, [cr('div', { textContent: `Select candidates (max ${Math.min(cands.length, 8)}):` }, { marginBottom: '3px', fontWeight: 'bold' })]);
    selectedComparisonCandidates = selectedComparisonCandidates.filter(i => i < cands.length);
    if (!selectedComparisonCandidates.length && cands.length > 0) selectedComparisonCandidates = [0, 1].filter(i => i < cands.length);
    cands.forEach((c, i) => {
      const cb = cr('input', { type: 'checkbox', id: `cand_check_${i}`, value: i, checked: selectedComparisonCandidates.includes(i) }, { marginRight: '4px' });
      cb.addEventListener('change', function () { const max = Math.min(cands.length, 8); if (this.checked) { if (selectedComparisonCandidates.length < max) selectedComparisonCandidates.push(i); else { this.checked = false; alert(`Maximum ${max} candidates can be compared`); } } else { if (selectedComparisonCandidates.length > 1) selectedComparisonCandidates = selectedComparisonCandidates.filter(x => x !== i); else this.checked = true; } tU(); });
      const lb = cr('label', { htmlFor: `cand_check_${i}`, textContent: c.fields.last_name }, { cursor: 'pointer' });
      cmpDiv.appendChild(cr('div', {}, { marginBottom: '2px' }, [cb, lb]));
    });
    aCDiv.appendChild(cmpDiv); issDiv.appendChild(aCDiv); frag.appendChild(issDiv);

    const expDiv = cr('div', {}, { marginTop: '8px', borderTop: '1px solid #ccc', paddingTop: '8px' });
    const expBtn = cr('button', { id: 'grid_export_btn', textContent: 'Export map(s)' }, { fontSize: '11px', padding: '4px', width: '100%', cursor: 'pointer', backgroundColor: '#e6ffe6', border: '1px solid #aaa', borderRadius: '3px', fontWeight: 'bold' });
    expBtn.addEventListener('click', openExportDialog);
    expDiv.appendChild(expBtn);
    frag.appendChild(expDiv);

    ctrl.appendChild(frag); document.body.appendChild(ctrl);
    makeDraggable(ctrl, hnd);
    updateControls();
  }

  function createIssueStanceLegend(iIdx) {
    const f = document.createDocumentFragment();
    if (showAverageIssueStance) {
      f.appendChild(cr('div', { textContent: 'Average issue stance' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
      f.appendChild(cr('div', { textContent: 'Assumes 1 is most conservative and 7 is most liberal. It might not be true for some mods!' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#666' }));
      f.appendChild(makeLegendTable(["1: Very Conservative", "2: Conservative", "3: Somewhat Conservative", "4: Moderate", "5: Somewhat Liberal", "6: Liberal", "7: Very Liberal"].map((l, i) => ({ color: ["#8B0000", "#FF0000", "#FF8D1C", "#FFD700", "#32CD32", "#0000FF", "#000080"][i], label: l }))));
    } else {
      const iss = campaignTrail_temp.issues_json?.[iIdx]; if (!iss) return null;
      f.appendChild(cr('div', { textContent: iss.fields.name + ' stance' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
      const items = [];
      for (let s = 1; s <= 7; s++) if (iss.fields[`stance_${s}`]) items.push({ color: ["#8B0000", "#FF0000", "#FF8D1C", "#FFD700", "#32CD32", "#0000FF", "#000080"][s - 1], label: `${s}: ${iss.fields[`stance_${s}`]}` });
      f.appendChild(makeLegendTable(items));
    }
    return cr('div', {}, {}, [f]);
  }

  function createTippingPointLegend() {
    const tp = calculateTippingPointPath(), f = document.createDocumentFragment();
    if (!tp) return cr('div', {}, {}, [cr('div', { textContent: 'No path to victory' }, { fontWeight: 'bold', textAlign: 'center' }), cr('div', { textContent: 'This candidate has already won!' }, { fontSize: '10px', color: '#666', textAlign: 'center', marginTop: '5px' })]);
    f.appendChild(cr('div', { textContent: `${tp.candidate.fields.last_name} path to victory` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { textContent: `Current: ${tp.currentEVs} EVs | Needs: ${tp.neededEVs} more | Path total: ${tp.totalPathEVs}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    if (tp.tippingPointState) f.appendChild(cr('div', { textContent: `Tipping point state: ${tp.tippingPointState}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#d63384', fontWeight: 'bold' }));
    const cH = cr('div', {}, { fontWeight: 'bold', margin: '2px 0' });
    cH.innerHTML = `<span style="display:inline-block;width:12px;height:12px;background:${tp.candidate.fields.color_hex};border:1px solid #999;margin-right:4px;vertical-align:bottom;"></span>Currently won`;
    f.appendChild(cr('div', {}, { fontSize: '10px', marginBottom: '8px', padding: '3px', backgroundColor: '#f9f9f9', border: '1px solid #ddd' }, [cH]));

    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse', marginTop: '5px' });
    const hR = t.insertRow(); hR.style.backgroundColor = '#f0f0f0';
    [{ t: 'State', a: 'left' }, { t: 'EVs', a: 'center' }, { t: 'Gap', a: 'center' }].forEach(h => { const c = hR.insertCell(); c.textContent = h.t; Object.assign(c.style, { fontWeight: 'bold', fontSize: '9px', padding: '2px 4px', textAlign: h.a }); });
    tp.path.forEach(s => {
      const r = t.insertRow(), sC = r.insertCell(); sC.style.fontSize = '9px'; sC.style.padding = '2px 4px';
      sC.appendChild(cr('span', {}, { display: 'inline-block', width: '8px', height: '8px', backgroundColor: getTippingPointColor(s.pathPosition, s.isRequired, s.deficit, tp.path.length, tp.candidate.fields.color_hex), marginRight: '3px', border: '1px solid #999', verticalAlign: 'middle' }));
      sC.appendChild(document.createTextNode(s.abbr === tp.tippingPointState ? `${s.pathPosition}. ${s.abbr} ★` : `${s.pathPosition}. ${s.abbr}`));
      if (s.abbr === tp.tippingPointState) { sC.style.fontWeight = 'bold'; sC.style.color = '#d63384'; }
      const eV = r.insertCell(); eV.textContent = s.electoralVotes; Object.assign(eV.style, { fontSize: '9px', padding: '2px 4px', textAlign: 'center' });
      const dV = r.insertCell(); dV.textContent = `${(s.deficit * 100).toFixed(1)}%`; Object.assign(dV.style, { fontSize: '9px', padding: '2px 4px', textAlign: 'center' });
    });
    f.appendChild(t);
    f.appendChild(cr('div', { textContent: '★ = Tipping point | Darker = Higher priority' }, { fontSize: '9px', marginTop: '5px', color: '#666', textAlign: 'center' }));
    return cr('div', {}, {}, [f]);
  }

  function calculateCombinerResults(idx1, idx2, idx3 = -1) {
    const cands = getActiveCandidates(), vIdxs = idx3 !== -1 ? [idx1, idx2, idx3] : [idx1, idx2];
    if (new Set(vIdxs).size !== vIdxs.length || vIdxs.some(i => i >= cands.length || i < 0)) return {};
    const c1 = cands[idx1], c2 = cands[idx2], c3 = idx3 !== -1 ? cands[idx3] : null, res = {}; let tEV = 0;
    campaignTrail_temp.final_state_results.forEach(r => {
      const eV = campaignTrail_temp.states_json.find(s => s.pk === r.state)?.fields.electoral_votes || 0;
      const o1 = r.result.find(x => x.candidate === c1.pk), o2 = r.result.find(x => x.candidate === c2.pk), o3 = c3 ? r.result.find(x => x.candidate === c3.pk) : null;
      const v1 = o1?.percent || 0, v2 = o2?.percent || 0, v3 = o3?.percent || 0, cV = v1 + v2 + v3;
      const nRes = r.result.filter(x => ![c1.pk, c2.pk, c3?.pk].includes(x.candidate)).map(x => ({ ...x }));
      nRes.push({ candidate: c1.pk, percent: cV, votes: (o1?.votes || 0) + (o2?.votes || 0) + (o3?.votes || 0) });
      nRes.sort((a, b) => b.percent - a.percent);
      const wWin = nRes[0].candidate === c1.pk;
      res[r.abbr] = { wouldWin: wWin, electoralVotes: eV, combinedVoteShare: cV, originalCandidate1Votes: v1, originalCandidate2Votes: v2, originalCandidate3Votes: v3, projectedMargin: nRes.length >= 2 ? nRes[0].percent - nRes[1].percent : nRes[0].percent, newWinner: nRes[0].candidate, newResults: nRes };
      if (wWin) tEV += eV;
    });
    return { states: res, totalElectoralVotes: tEV, candidate1Index: idx1, candidate2Index: idx2, candidate3Index: idx3, candidate1: c1, candidate2: c2, candidate3: c3 };
  }

  function calculateHeadToHeadResults(t1i1, t1i2, t2i1, t2i2) {
    const c = getActiveCandidates(), t1c1 = c[t1i1], t1c2 = c[t1i2], t2c1 = c[t2i1], t2c2 = c[t2i2];
    if (!t1c1 || !t1c2 || !t2c1 || !t2c2) return {};
    const res = {}; let ev1 = 0, ev2 = 0;
    campaignTrail_temp.final_state_results.forEach(r => {
      const eV = campaignTrail_temp.states_json.find(s => s.pk === r.state)?.fields.electoral_votes || 0;
      const v1 = (r.result.find(x => x.candidate === t1c1.pk)?.percent || 0) + (r.result.find(x => x.candidate === t1c2.pk)?.percent || 0);
      const v2 = (r.result.find(x => x.candidate === t2c1.pk)?.percent || 0) + (r.result.find(x => x.candidate === t2c2.pk)?.percent || 0);
      const w1 = v1 > v2;
      res[r.abbr] = { team1Wins: w1, team2Wins: !w1, electoralVotes: eV, team1VoteShare: v1, team2VoteShare: v2, margin: Math.abs(v1 - v2), winner: w1 ? 'team1' : 'team2' };
      if (w1) ev1 += eV; else ev2 += eV;
    });
    return { states: res, team1ElectoralVotes: ev1, team2ElectoralVotes: ev2, team1Candidate1: t1c1, team1Candidate2: t1c2, team2Candidate1: t2c1, team2Candidate2: t2c2 };
  }

  function calculateCoalitionResults(idx, targetV) {
    const c = getActiveCandidates()[idx]; if (!c) return {};
    const res = {}, stByM = []; let tEV = 0, simNat = 0, totAll = 0;
    const nV = campaignTrail_temp.final_overall_results.find(r => r.candidate === c.pk)?.popular_votes || 0;
    const nTot = campaignTrail_temp.final_overall_results.reduce((s, r) => s + r.popular_votes, 0);
    const actNat = nTot > 0 ? nV / nTot : 0, nSw = targetV - actNat;

    campaignTrail_temp.final_state_results.forEach(r => {
      const sD = campaignTrail_temp.states_json.find(s => s.pk === r.state);
      const eV = sD?.fields.electoral_votes || 0;
      let sV = 0; r.result.forEach(x => sV += x.votes || 0);
      if (sV === 0) sV = sD?.fields.popular_votes || 0;
      totAll += sV;

      const cV = r.result.find(x => x.candidate === c.pk)?.percent || 0;
      let nTV = coalitionStateOverrides[r.abbr];

      if (nTV === undefined) {
        const cM = r.result.length >= 2 ? r.result[0].percent - r.result[1].percent : 1;
        const mod = cM < 0.05 ? 1.4 : cM < 0.10 ? 1.2 : cM < 0.20 ? 1.0 : 0.7;
        nTV = Math.max(0, Math.min(1, cV + nSw * mod));
      }
      simNat += nTV * sV;

      const oT = r.result.filter(x => x.candidate !== c.pk).reduce((s, x) => s + x.percent, 0);
      const rem = 1 - nTV;
      const nRes = r.result.map(x => x.candidate === c.pk ? { ...x, percent: nTV } : { ...x, percent: rem * (oT > 0 ? x.percent / oT : 0) }).sort((a, b) => b.percent - a.percent);
      const wW = nRes[0].candidate === c.pk, nM = nRes.length >= 2 ? nRes[0].percent - nRes[1].percent : nRes[0].percent;
      res[r.abbr] = { wouldWin: wW, electoralVotes: eV, currentVoteShare: cV, newVoteShare: nTV, projectedMargin: wW ? nM : 0, newWinner: nRes[0].candidate, newResults: nRes, swing: nTV - cV };
      if (wW) tEV += eV;
      stByM.push({ abbr: r.abbr, margin: wW ? nM : -nM, electoralVotes: eV, wouldWin: wW });
    });

    let tip = null, rEV = 0; const tThresh = campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270;
    stByM.filter(s => s.wouldWin).sort((a, b) => a.margin - b.margin).forEach(s => { rEV += s.electoralVotes; if (rEV >= tThresh && !tip) tip = s.abbr; });
    return { states: res, totalElectoralVotes: tEV, tippingPointState: tip, candidateIndex: idx, targetVoteShare: targetV, newNatPct: totAll > 0 ? simNat / totAll : targetV, overrideCount: Object.keys(coalitionStateOverrides).length };
  }

  function createIssueWeightLegend(iIdx) {
    if (showAverageIssueStance) return cr('div', {}, {}, [cr('div', { textContent: 'No data' }, { fontWeight: 'bold', textAlign: 'center' }), cr('p', { textContent: 'The "Average of all issues" view is not applicable to Issue importance. Please select a specific issue from the dropdown.' }, { fontSize: '10px', textAlign: 'center', margin: '5px 0 0 0', color: '#555' })]);
    const iss = campaignTrail_temp.issues_json?.[iIdx]; if (!iss) return null;
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: iss.fields.name + ' Importance' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    let hW = -1, lW = 999, hS = '', lS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      const w = campaignTrail_temp.state_issue_score_json?.find(s => s.fields.state === r.state && s.fields.issue === iss.pk)?.fields.weight;
      if (w != null) { if (w > hW) { hW = w; hS = r.abbr; } if (w < lW) { lW = w; lS = r.abbr; } }
    });
    f.appendChild(cr('div', { textContent: hS && lS ? (hW === lW ? `All states uniform` : `Highest priority: ${hS} (${hW.toFixed(2)}) | Lowest: ${lS} (${lW.toFixed(2)})`) : 'No weight data available' }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    const rng = getIssueWeightRange(iIdx);
    if (rng && rng.min === rng.max) {
      f.appendChild(makeLegendTable([{ color: "#C9C9C9", label: `Uniform importance (${rng.min.toFixed(2)})` }]));
    } else if (rng && (rng.max - rng.min) > 0.15) {
      const sz = (rng.max - rng.min) / 5, items = [];
      for (let i = 4; i >= 0; i--) {
        const mn = rng.min + (i * sz), mx = i === 4 ? rng.max : rng.min + ((i + 1) * sz);
        items.push({ color: getIssueWeightColor((mn + mx) / 2, iIdx), label: i === 4 ? `${mn.toFixed(2)}+ (Highest)` : i === 0 ? `${mn.toFixed(2)}-${mx.toFixed(2)} (Lowest)` : `${mn.toFixed(2)}-${mx.toFixed(2)}` });
      }
      f.appendChild(makeLegendTable(items));
    } else {
      f.appendChild(makeLegendTable([{ color: "#0000CD", label: "0.85+ (Critical)" }, { color: "#1E90FF", label: "0.70-0.85 (Very High)" }, { color: "#4682B4", label: "0.55-0.70 (High)" }, { color: "#87CEEB", label: "0.40-0.55 (Moderate)" }, { color: "#B0C4DE", label: "0.25-0.40 (Low)" }, { color: "#E6E6FA", label: "0.10-0.25 (Very Low)" }, { color: "#F8F8FF", label: "<0.10 (Minimal)" }]));
    }
    return cr('div', {}, {}, [f]);
  }

  function createCandidateCombinerLegend() {
    if (!combinerResults?.states) return null;
    const f = document.createDocumentFragment(), { candidate1: c1, candidate2: c2, candidate3: c3, totalElectoralVotes: tEV } = combinerResults;
    f.appendChild(cr('div', { textContent: `${c1.fields.last_name} + ${c2.fields.last_name}${c3 ? ` + ${c3.fields.last_name}` : ''}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const thresh = campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270;
    const oEV1 = campaignTrail_temp.final_overall_results.find(r => r.candidate === c1.pk)?.electoral_votes || 0;
    const oEV2 = campaignTrail_temp.final_overall_results.find(r => r.candidate === c2.pk)?.electoral_votes || 0;
    const oEV3 = c3 ? (campaignTrail_temp.final_overall_results.find(r => r.candidate === c3.pk)?.electoral_votes || 0) : 0;
    const chg = tEV - (oEV1 + oEV2 + oEV3);
    f.appendChild(cr('div', { textContent: `Combined EVs: ${tEV}/${thresh}${chg !== 0 ? ` (${chg > 0 ? '+' : ''}${chg} vs separate)` : ''}` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: tEV >= thresh ? '#006400' : '#8B0000', fontWeight: 'bold' }));
    let tV = 0, t1 = 0, t2 = 0, t3 = 0, c = 0;
    for (const a in combinerResults.states) { const s = combinerResults.states[a]; tV += s.combinedVoteShare; t1 += s.originalCandidate1Votes; t2 += s.originalCandidate2Votes; t3 += s.originalCandidate3Votes || 0; c++; }
    if (c > 0) f.appendChild(cr('div', { textContent: `Avg vote share: ${(tV / c * 100).toFixed(1)}% (${(t1 / c * 100).toFixed(1)}% + ${(t2 / c * 100).toFixed(1)}%${c3 ? ` + ${(t3 / c * 100).toFixed(1)}%` : ''})` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(makeLegendTable([{ color: blendMarginColor(c1.fields.color_hex, 0.20), label: ">15% margin (Safe)" }, { color: blendMarginColor(c1.fields.color_hex, 0.12), label: "10-15% (Solid)" }, { color: blendMarginColor(c1.fields.color_hex, 0.07), label: "5-10% (Likely)" }, { color: blendMarginColor(c1.fields.color_hex, 0.03), label: "1-5% (Lean)" }, { color: blendMarginColor(c1.fields.color_hex, 0.005), label: "<1% (Tossup)" }, { color: "#E0E0E0", label: "Does not win" }]));
    const flips = [];
    for (const a in combinerResults.states) {
      const oW = campaignTrail_temp.final_state_results.find(r => r.abbr === a)?.result[0]?.candidate, nW = combinerResults.states[a].newWinner;
      if (oW !== nW && nW === c1.pk) flips.push({ abbr: a, ev: combinerResults.states[a].electoralVotes, m: combinerResults.states[a].projectedMargin });
    }
    if (flips.length) {
      const fL = flips.sort((a, b) => a.m - b.m).map(s => `${s.abbr} (${s.ev} EVs, +${(s.m * 100).toFixed(1)}%)`);
      f.appendChild(cr('div', {}, { marginTop: '8px', padding: '4px', backgroundColor: '#f9f9f9', border: '1px solid #ddd', borderRadius: '3px' }, [
        cr('div', { textContent: `States flipped (${flips.length})` }, { fontWeight: 'bold', fontSize: '10px', marginBottom: '3px', textAlign: 'center' }),
        cr('div', { textContent: fL.length > 3 ? Array.from({ length: Math.ceil(fL.length / 3) }, (_, i) => fL.slice(i * 3, i * 3 + 3).join(', ')).join('\n') : fL.join(', ') }, { fontSize: '9px', textAlign: 'center', lineHeight: '1.2', whiteSpace: fL.length > 3 ? 'pre-line' : 'normal' })
      ]));
    } else f.appendChild(cr('div', { textContent: 'No states flipped by combination' }, { marginTop: '8px', fontSize: '9px', textAlign: 'center', color: '#666', fontStyle: 'italic' }));
    return cr('div', {}, {}, [f]);
  }

  function createHeadToHeadLegend() {
    if (!headToHeadResults?.states) return null;
    const f = document.createDocumentFragment(), r = headToHeadResults;
    f.appendChild(cr('div', { textContent: 'Head-to-Head Results' }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const tDiv = cr('div', {}, { fontSize: '9px', marginBottom: '8px', textAlign: 'center' });
    const t1 = cr('div', {}, { marginBottom: '2px' }); t1.innerHTML = `<span style="display:inline-block;width:12px;height:12px;background:${r.team1Candidate1.fields.color_hex};border:1px solid #999;margin-right:4px;vertical-align:middle;"></span>Team 1: ${r.team1Candidate1.fields.last_name} + ${r.team1Candidate2.fields.last_name}`;
    const t2 = cr('div'); t2.innerHTML = `<span style="display:inline-block;width:12px;height:12px;background:${r.team2Candidate1.fields.color_hex};border:1px solid #999;margin-right:4px;vertical-align:middle;"></span>Team 2: ${r.team2Candidate1.fields.last_name} + ${r.team2Candidate2.fields.last_name}`;
    tDiv.appendChild(t1); tDiv.appendChild(t2); f.appendChild(tDiv);
    const th = campaignTrail_temp.election_json?.[0]?.fields?.winning_electoral_vote_number || 270;
    f.appendChild(cr('div', { textContent: r.team1ElectoralVotes >= th ? `Team 1 wins! ${r.team1ElectoralVotes}-${r.team2ElectoralVotes}` : r.team2ElectoralVotes >= th ? `Team 2 wins! ${r.team2ElectoralVotes}-${r.team1ElectoralVotes}` : `No majority: ${r.team1ElectoralVotes}-${r.team2ElectoralVotes}` }, { fontSize: '10px', marginBottom: '8px', textAlign: 'center', fontWeight: 'bold', color: r.team1ElectoralVotes >= th ? '#006400' : r.team2ElectoralVotes >= th ? '#8B0000' : '#666' }));
    f.appendChild(makeLegendTable([{ color: blendMarginColor(r.team1Candidate1.fields.color_hex, 0.20), label: "Team 1 >15%" }, { color: blendMarginColor(r.team1Candidate1.fields.color_hex, 0.07), label: "Team 1 5-15%" }, { color: blendMarginColor(r.team1Candidate1.fields.color_hex, 0.005), label: "Team 1 <5%" }, { color: blendMarginColor(r.team2Candidate1.fields.color_hex, 0.005), label: "Team 2 <5%" }, { color: blendMarginColor(r.team2Candidate1.fields.color_hex, 0.07), label: "Team 2 5-15%" }, { color: blendMarginColor(r.team2Candidate1.fields.color_hex, 0.20), label: "Team 2 >15%" }]));
    return cr('div', {}, {}, [f]);
  }

  function createSenateRacesLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'U.S. Senate' }, { fontWeight: 'bold', fontSize: '14px', marginBottom: '8px', textAlign: 'center' }));
    let dS = 0, rS = 0, iS = 0, sD = getSenateRaceData();
    if (sD && Object.keys(sD).length > 0) {
      dS = Math.round((100 - Object.keys(sD).length) * 0.45); rS = 100 - Object.keys(sD).length - dS;
      Object.values(sD).forEach(r => { if (r.dem > r.rep && r.dem > (r.trd || 0)) dS++; else if (r.rep > r.dem && r.rep > (r.trd || 0)) rS++; else if ((r.trd || 0) > 0) iS++; });
    } else { dS = 51; rS = 49; iS = 0; }
    const sDiv = cr('div', {}, { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', padding: '6px', backgroundColor: '#f8f8f8', border: '1px solid #ddd', borderRadius: '3px' });
    sDiv.innerHTML = `<span style="color: #0487E6; font-weight: bold;">DEM: ${dS}</span><span style="color: #FFDE3A; font-weight: bold;">IND: ${iS}</span><span style="color: #DD2929; font-weight: bold;">REP: ${rS}</span>`;
    f.appendChild(sDiv);
    const sm = window.currentSenateMode || 'solid';
    const items = sm === 'holds_gains' ? [{ color: '#92C5DE', label: 'Democratic hold' }, { color: '#0671B0', label: 'Democratic gain' }, { color: '#F48882', label: 'Republican hold' }, { color: '#CA0120', label: 'Republican gain' }] :
      sm === 'margins' ? [{ color: '#0487E6', label: 'Democratic wins' }, { color: '#DD2929', label: 'Republican wins' }] :
        [{ color: '#0487E6', label: 'Democratic win' }, { color: '#DD2929', label: 'Republican win' }, { color: '#FFDE3A', label: 'Independent win' }, { color: '#E0E0E0', label: 'No election' }];
    f.appendChild(makeLegendTable(items));
    return cr('div', {}, { width: '100%', fontSize: '11px' }, [f]);
  }

  function createHouseCompositionLegend() {
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: 'U.S. House' }, { fontWeight: 'bold', fontSize: '14px', marginBottom: '8px', textAlign: 'center' }));
    const hD = getHouseCompositionData(), t = hD._totals || { dem: 0, rep: 0, ind: 0, total: 435 };
    const sDiv = cr('div', {}, { display: 'flex', justifyContent: 'space-around', marginBottom: '8px', padding: '6px', backgroundColor: '#f8f8f8', border: '1px solid #ddd', borderRadius: '3px' });
    sDiv.innerHTML = `<span style="color: #0487E6; font-weight: bold;">DEM: ${t.dem}</span>${t.ind > 0 ? ` <span style="color: #D4AF37; font-weight: bold;">IND: ${t.ind}</span>` : ''} <span style="color: #DD2929; font-weight: bold;">REP: ${t.rep}</span>`;
    f.appendChild(sDiv);
    const uC = new Set(Object.keys(hD).filter(a => a !== '_totals' && hD[a].color).map(a => hD[a].color.toUpperCase()));
    const items = [{ color: '#0000AA', label: 'All Democratic (100%)' }, { color: '#2b6cb8', label: 'Strong Dem (80-99%)' }, { color: '#0487E6', label: 'Likely Dem (70-79%)' }, { color: '#3A9FE0', label: 'Lean Dem (60-69%)' }, { color: '#9DCDF3', label: 'Slight Dem (51-59%)' }, { color: '#D896FF', label: 'Split Delegation (50%)' }, { color: '#FF9999', label: 'Slight Rep (51-59%)' }, { color: '#FF3333', label: 'Lean Rep (60-69%)' }, { color: '#DD2929', label: 'Likely Rep (70-79%)' }, { color: '#c12525', label: 'Strong Rep (80-99%)' }, { color: '#880000', label: 'All Republican (100%)' }, { color: '#FFDE3A', label: 'Independent Member' }].filter(i => uC.has(i.color.toUpperCase()));
    f.appendChild(makeLegendTable(items));
    f.appendChild(cr('div', { textContent: 'Colors represent seat share within state delegation' }, { fontSize: '9px', marginTop: '8px', color: '#666', textAlign: 'center', fontStyle: 'italic' }));
    return cr('div', {}, { width: '100%', fontSize: '11px' }, [f]);
  }

  function createCandidateIssueAlignmentLegend(iIdx, cIdx) {
    if (!campaignTrail_temp.issues_json || (iIdx >= campaignTrail_temp.issues_json.length && !showAverageIssueStance)) return null;
    const isA = showAverageIssueStance, iss = isA ? { fields: { name: "Average of all issues" } } : campaignTrail_temp.issues_json[iIdx];
    const c = getActiveCandidates()[cIdx]; if (!c) return null;
    let cS = 0, cN = 1;
    if (isA) {
      let t = 0, ct = 0; campaignTrail_temp.issues_json.forEach(i => { const score = getEffectiveCandidateIssueScore(c.pk, i.pk); if (score != null) { t += score; ct++; } });
      cS = ct > 0 ? t / ct : 0; cN = getStanceNumber(cS);
    } else {
      const score = getEffectiveCandidateIssueScore(c.pk, iss.pk);
      if (score == null) return null; cS = score; cN = getStanceNumber(cS);
    }
    let bA = 2, wA = 0, bS = '', wS = '';
    campaignTrail_temp.final_state_results.forEach(r => {
      const a = isA
        ? (styleCache.candidate_issue_alignment[r.abbr]?.average?.[cIdx]?.alignment ?? 999)
        : (styleCache.candidate_issue_alignment[r.abbr]?.[iIdx]?.[cIdx]?.alignment ?? 999);
      if (a < 999) { if (a < bA) { bA = a; bS = r.abbr; } if (a > wA) { wA = a; wS = r.abbr; } }
    });
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: `${c.fields.last_name} - ${iss.fields.name}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    f.appendChild(cr('div', { innerHTML: `Candidate stance: ${isA ? `${cN}: ${["Very Conservative", "Conservative", "Somewhat Conservative", "Moderate", "Somewhat Liberal", "Liberal", "Very Liberal"][cN - 1]}` : (iss.fields[`stance_${cN}`] || `Stance ${cN}`)} (${cS.toFixed(2)})` }, { fontSize: '9px', marginBottom: '3px', textAlign: 'center', color: '#333', fontWeight: 'bold' }));
    f.appendChild(cr('div', { textContent: `Best: ${bS} (${bA.toFixed(2)}) | Worst: ${wS} (${wA.toFixed(2)})` }, { fontSize: '9px', marginBottom: '5px', textAlign: 'center', color: '#555' }));
    f.appendChild(makeLegendTable([{ color: "#006400", label: "Perfect Sync (0-0.2)" }, { color: "#228B22", label: "Well Aligned (0.2-0.4)" }, { color: "#32CD32", label: "Generally Aligned (0.4-0.6)" }, { color: "#FFD700", label: "Somewhat Off (0.6-0.8)" }, { color: "#FF8C00", label: "Misaligned (0.8-1.0)" }, { color: "#FF4500", label: "Very Misaligned (1.0-1.2)" }, { color: "#8B0000", label: "Completely Opposed (1.2+)" }]));
    return cr('div', {}, {}, [f]);
  }

  function createComparisonAlignmentLegend(iIdx) {
    if (!campaignTrail_temp.issues_json || (iIdx >= campaignTrail_temp.issues_json.length && !showAverageIssueStance)) return null;
    const isA = showAverageIssueStance, iss = isA ? { fields: { name: "Average of all issues" } } : campaignTrail_temp.issues_json[iIdx], cands = getActiveCandidates();
    const f = document.createDocumentFragment();
    f.appendChild(cr('div', { textContent: `Alignment comparison - ${iss.fields.name}` }, { fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }));
    const t = cr('table', {}, { width: '100%', borderCollapse: 'collapse', marginBottom: '8px' });
    const hR = t.insertRow(); hR.style.backgroundColor = '#f0f0f0';
    [{ t: 'Candidate', a: 'left' }, { t: 'Best match', a: 'center' }].forEach(h => { const c = hR.insertCell(); c.textContent = h.t; Object.assign(c.style, { fontWeight: 'bold', fontSize: '9px', padding: '3px', textAlign: h.a }); });
    selectedComparisonCandidates.filter(i => i < cands.length).forEach(i => {
      const c = cands[i], r = t.insertRow(); let cS = 0;
      if (isA) { let tS = 0, ct = 0; campaignTrail_temp.issues_json.forEach(iss2 => { const score = getEffectiveCandidateIssueScore(c.pk, iss2.pk); if (score != null) { tS += score; ct++; } }); cS = ct > 0 ? tS / ct : 0; }
      else cS = getEffectiveCandidateIssueScore(c.pk, iss.pk) ?? 0;
      const nC = r.insertCell(); nC.style.fontSize = '9px'; nC.style.padding = '3px';
      nC.appendChild(cr('span', {}, { display: 'inline-block', width: '10px', height: '10px', backgroundColor: c.fields.color_hex, marginRight: '4px', border: '1px solid #999' }));
      nC.appendChild(document.createTextNode(`${c.fields.last_name} (${cS.toFixed(2)})`));
      let bA = 999, bS = '';
      campaignTrail_temp.final_state_results.forEach(sr => { const a = styleCache.candidate_issue_alignment[sr.abbr]?.[isA ? 'average' : iIdx]?.[i]?.alignment ?? 999; if (a < bA) { bA = a; bS = sr.abbr; } });
      const bsC = r.insertCell(); bsC.textContent = bS ? `${bS} (${bA.toFixed(2)})` : 'N/A'; Object.assign(bsC.style, { fontSize: '9px', padding: '3px', textAlign: 'center' });
    });
    f.appendChild(t);
    f.appendChild(cr('div', {}, { fontSize: '9px', marginTop: '5px' }, [cr('div', { textContent: 'Map shows best-aligned candidate per state' }, { fontWeight: 'bold', marginBottom: '3px', textAlign: 'center' })]));
    return cr('div', {}, {}, [f]);
  }

  function updateLegend() {
    let leg = document.getElementById('map_legend');
    if (currentMode === VISUALIZATION_MODES.SOLID && !window._isExporting) { if (leg) leg.style.display = 'none'; return; }
    let cCont;
    if (!leg) {
      leg = cr('div', { id: 'map_legend' }, { position: 'absolute', background: 'rgba(252, 252, 252, 0.92)', border: '1px solid #aaa', padding: '8px', borderRadius: '4px', boxShadow: '0 1px 4px rgba(0,0,0,0.2)', zIndex: '1000', fontSize: '11px' });
      const hnd = cr('div', {}, { height: '20px', marginBottom: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)', borderBottom: '1px solid #ccc', cursor: 'move', marginLeft: '-8px', marginRight: '-8px', marginTop: '-8px', borderRadius: '4px 4px 0 0' }, [cr('span', { textContent: '⋮⋮' }, { color: '#999', fontSize: '12px', letterSpacing: '2px' })]);
      leg.appendChild(hnd);
      cCont = cr('div', { id: 'map_legend_content' }); leg.appendChild(cCont);
      if (legendMoved && legendPosition) { leg.style.left = legendPosition.left + 'px'; leg.style.top = legendPosition.top + 'px'; document.body.appendChild(leg); }
      else {
        const ctrl = document.getElementById('map_controls'), sT = document.documentElement.scrollTop || document.body.scrollTop;
        if (ctrl) {
          leg.style.visibility = 'hidden'; document.body.appendChild(leg);
          const r = ctrl.getBoundingClientRect();
          if ((r.bottom + 15 + leg.offsetHeight) < window.innerHeight) { leg.style.top = (r.bottom + sT + 15) + 'px'; leg.style.left = r.left + 'px'; }
          else if ((r.right + 15 + leg.offsetWidth) < window.innerWidth) { leg.style.top = (r.top + sT) + 'px'; leg.style.left = (r.right + 15) + 'px'; }
          else { leg.style.top = Math.max(sT + 10, r.top + sT - leg.offsetHeight - 15) + 'px'; leg.style.left = r.left + 'px'; }
          leg.style.visibility = 'visible';
        } else { leg.style.top = '350px'; leg.style.left = '20px'; document.body.appendChild(leg); }
      }
      makeDraggable(leg, hnd);
    } else { leg.style.display = 'block'; cCont = document.getElementById('map_legend_content'); }
    leg.style.width = currentMode === VISUALIZATION_MODES.CANDIDATE_COMBINER && headToHeadMode ? '200px' : '180px';

    const spec = getLegendNode(currentMode);
    if (spec) cCont.replaceChildren(spec);
    else cCont.replaceChildren();
  }

  function isInElectionMapView() { return document.getElementById('map_container') && document.getElementById('final_election_map_button')?.disabled === true; }

  function initVisualization() {
    if (!isInElectionMapView()) return;
    if (isInitialized) { if (!document.getElementById('map_controls')) { updateControls(); updateLegend(); } return; }
    prepareStyles(); updateControls(); currentMode = VISUALIZATION_MODES.SOLID; updateMapStyles(); updateLegend();
    const map = $('#map_container').data('plugin-usmap');
    if (map && !map._customHoverAttached) {
      map.options.mouseover = function (e, d) { d.shape.attr({ fill: d.shape.data('hoverFill') || "#AAAAAA" }); if (map.options.click) map.options.click(e, d); return false; };
      map.options.mouseout = function (e, d) { d.shape.attr({ fill: d.shape.data('originalFill') || "#C9C9C9" }); return false; };
      map._customHoverAttached = true;
      for (const a in map.stateShapes) if (map.stateShapes[a]?.data) { map.stateShapes[a].data('originalFill', map.stateShapes[a].attr('fill')); map.stateShapes[a].data('hoverFill', darkenColor(map.stateShapes[a].attr('fill'))); }
    }
    isInitialized = true;
  }

  function hookMapButton() {
    const btn = document.getElementById('final_election_map_button');
    if (btn && !btn._marginHooked) {
      const oClk = btn.onclick;
      btn.onclick = function (e) { if (oClk) oClk.call(this, e); isInitialized = false; styleCache = {}; setTimeout(initVisualization, 200); };
      btn._marginHooked = true;
    }
  }

  hookMapButton();
  if (isInElectionMapView()) initVisualization();

  window.dataVisualizer = {
    refreshVisualization: function () { hookMapButton(); if (isInElectionMapView() && !isInitialized) initVisualization(); },
    forceReset: function () { isInitialized = false; styleCache = {}; }
  };
})();

// This is a catch-all mutation observer so that
// we keep one having them all run at once
(function () {
  'use strict';

  if (window.bobert) {
    window.bobert.disconnect();
  }

  window.bobertTasks = [];

  const initialTasks = () => {
    // data visualizer
    try { window.dataVisualizer?.refreshVisualization?.(); } catch (e) { }
  };

  window.bobertTasks.push(initialTasks);

  let scheduled = false;

  const runTasks = () => {
    scheduled = false;
    const tasks = window.bobertTasks;

    if (tasks.length === 0) {
      if (window.bobert) window.bobert.disconnect();
      return;
    }

    for (let i = tasks.length - 1; i >= 0; i--) {
      try {
        if (tasks[i]() === true) tasks.splice(i, 1);
      } catch (e) {
        console.error("bobert task failed:", e);
      }
    }

    if (tasks.length === 0 && window.bobert) {
      window.bobert.disconnect();
    }
  };

  const handleMutations = () => {
    if (scheduled || window.bobertTasks.length === 0) return;
    scheduled = true;
    requestAnimationFrame(runTasks);
  };

  const targetNode = document.getElementById("game_window");

  if (targetNode) {
    window.bobert = new MutationObserver(handleMutations);
    window.bobert.observe(targetNode, { childList: true, subtree: true });
    handleMutations();
    //console.log("bobert...");
  } else {
    console.warn("Zoinks! Bobert could not find game_window.");
  }
})();

// This is a dynamic election night thingy,
// similar to that of The Political Process
(function () {
  //if (!window.campaignTrail_temp?.dynamicEN) return;

  var oldElectionNight = window.electionNight;

  // configure time increment if desired, defaults to 3 for high-frequency ticks. old was 15
  var timeIncrement = window.campaignTrail_temp?.en_time_increment ?? 3; // minutes per tick
  var isPaused = false;
  var tickRate = 300; // default MS per tick. old was 1000

  var activeStateAbbr = null;
  var stateBiases = {};
  var currentTickState = {};

  var stateNextUpdate = {};

  window.electionNight = function (type = 'general', timestep = 10, states = []) {
    const isGeneral = type === 'general';
    const globalParam = campaignTrail_temp.global_parameter_json ? campaignTrail_temp.global_parameter_json[0].fields : {};

    // initialize data
    if (campaignTrail_temp.final_state_results.length > 0 && campaignTrail_temp.final_state_results[0].result) {
      campaignTrail_temp.final_overall_results = campaignTrail_temp.final_state_results[0].result.map((f) => ({
        candidate: f.candidate,
        electoral_votes: 0,
        popular_votes: 0,
      }));
    }

    const sortedCands = getSortedCands();
    const activeStates = isGeneral ? campaignTrail_temp.states_json : states;
    const someStatesHaveEVs = activeStates.some((f) => f.fields.electoral_votes > 0);
    const stateMap = mapPkToFields(activeStates);

    // reset simulation vars
    activeStateAbbr = null;
    isPaused = false;
    tickRate = 300;
    currentTickState = {};
    stateBiases = {};
    stateNextUpdate = {};

    // mirages!
    // for every state, we decide *how* it reports (e.g. urban dump, rural mirage, steady)
    activeStates.forEach(s => {
      const resData = campaignTrail_temp.final_state_results.find(r => r.state === s.pk);
      if (!resData) return;

      // find actual winner and runner up
      let sortedRes = [...resData.result].filter(r => r.votes > 0).sort((a, b) => b.votes - a.votes);
      let winner = sortedRes.length > 0 ? sortedRes[0].candidate : null;
      let runnerUp = sortedRes.length > 1 ? sortedRes[1].candidate : winner;

      // randomly pick a scenario
      let rand = Math.random();
      let biasCand = winner;
      let strength = 0;

      if (rand < 0.35) {
        // mirage (loser leads early)
        biasCand = runnerUp;
        strength = 0.15 + (Math.random() * 0.25);
      } else if (rand < 0.65) {
        // dominance (winner leads even more early)
        biasCand = winner;
        strength = 0.10 + (Math.random() * 0.15);
      } else {
        // balanced (roughly accurate from start)
        strength = 0.02;
      }

      stateBiases[s.pk] = {
        biasCandidate: biasCand,
        biasStrength: strength,
        // random reporting curve speed (0.8 = fast start, 1.2 = slow start)
        reportingSpeed: 0.8 + (Math.random() * 0.4),
        lastDisplayedProgress: 0,
        stagnationTicks: 0,
        // jitter the call time by +/- 15 minutes so it's not totally predictable
        callTimeJitter: Math.floor(Math.random() * 30) - 15
      };
    });

    const s = PROPS.ELECTIONS.get(String(campaignTrail_temp.election_id));
    const winningEV = s.winning_electoral_vote_number;
    const evsToWin = `${someStatesHaveEVs ? `</br>${formatNumbers(winningEV)} to win` : ""}`;
    const footerText = isGeneral ? 'Final results' : 'Back to questions';

    // remove old windows
    $("#election_night_overlay, #election_night_window").remove();

    // build HTML
    $("#game_window").html(`
    <div class="game_header">${window.corrr}</div>
    <div id="main_content_area">
      <div id="map_container"></div>
      <div id="menu_container">
        <div id="overall_result_container">
          <div id="overall_result">
            <h3>${isGeneral ? 'ELECTORAL VOTES' : 'DELEGATES'}</h3>
            <ul id="top_bar_list">
            </ul>
            <p id="progress_text">
              <span id="sim_clock" style="display: inline; font-weight:bold; color:#555;">--</span><br/>
              0% reporting
              ${evsToWin}
            </p>
          </div>
        </div>
        <div id="state_result_container">
          <div id="state_result">
            <h3>STATE RESULTS</h3>
            <p id="state_hover_info">Hover or click a state to view live returns.</p>
          </div>
        </div>
      </div>
    </div>
    <div id="map_footer">
       <div style="display:flex; align-items:center; justify-content:center; gap: 15px; margin-bottom: 8px; padding-top: 5px; border-top: 1px solid #ccc;">
            <button id="pause_play_btn" style="width: 80px; font-weight:bold;">PAUSE</button>

            <label style="font-size: 12px; font-weight:bold;">Speed:</label>
            <select id="speed_selector">
                <option value="600">Very Slow</option>
                <option value="400">Slow</option>
                <option value="300" selected>Default</option>
                <option value="200">Vanilla</option>
                <option value="150">Fast</option>
                <option value="100">Very Fast</option>
                <option value="0">Instant</option>
            </select>
			<button id="final_result_button">${footerText}</button>
       </div>
    </div>

    <div class="overlay" id="election_night_overlay"></div>
    <div class="overlay_window" id="election_night_window">
        <div class="overlay_window_content" id="election_night_content">
          <h3>Advisor Feedback</h3>
          <img src="${s.advisor_url}" width="208" height="128"/>
          <p>${isGeneral ? campaignTrail_temp.ElectionPopup : 'One of many election nights has arrived. Winning the delegates in these races will be vital to your primary victory.'}</p>
        </div>
      <div class="overlay_buttons" id="election_night_buttons">
        <button id="ok_button">OK</button><br>
      </div>
    </div>
  `);

    // map config
    const initialStyles = {};
    activeStates.forEach(st => {
      initialStyles[st.fields.abbr] = {
        fill: globalParam.default_map_color_hex,
        "fill-opacity": campaignTrail_temp.stateOpacity
      };
    });

    const hoverHandler = (e, data) => {
      activeStateAbbr = data.name;
      updateStateSidebar(activeStateAbbr);
    };

    $("#map_container").usmap({
      stateStyles: { fill: "transparent" },
      stateHoverStyles: { fill: "transparent" },
      stateSpecificStyles: initialStyles,
      stateSpecificHoverStyles: initialStyles,
      click: hoverHandler,
      mouseover: hoverHandler
    });

    // pre-calc data
    campaignTrail_temp.final_state_results.forEach((f) => {
      const stateObj = stateMap.get(String(f.state));
      const biasData = stateBiases[f.state];
      let rawCallTime = marginTime(f.result, stateObj.poll_closing_time);
      f.result_time = Math.max(stateObj.poll_closing_time + 1, rawCallTime + (biasData ? biasData.callTimeJitter : 0));
      f.total_votes_final = f.result.reduce((a, b) => a + b.votes, 0);

      let topV = -1;
      let win = null;
      f.result.forEach(r => { if (r.votes > topV) { topV = r.votes; win = r.candidate; } });
      f.final_winner = win;
    });

    // interaction handlers
    $("#ok_button").click(() => {
      $("#election_night_overlay, #election_night_window").remove();
      // initialize clock view on start
      $("#sim_clock").text(formatClock(time));
      window.results_timeout = setTimeout(loop, 1000);
    });

    $("#pause_play_btn").click(function () {
      isPaused = !isPaused;
      $(this).text(isPaused ? "PLAY" : "PAUSE");
      if (!isPaused) loop();
    });

    $("#speed_selector").change(function () {
      tickRate = parseInt($(this).val());
      if (tickRate === 0 && !isPaused) {
        time = 10000;
      }
    });

    $("#final_result_button").click(() => {
      clearTimeout(window.results_timeout);
      $("#map_footer").html("<i>Processing results...</i>");
      if (isGeneral) {
        handleFinalResults(10000);
        m();
      } else {
        campaignTrail_temp.question_number++;
        nextQuestion();
      }
    });

    // formats the in-game 'time' integer into a readable clock
    function formatClock(t) {
        // default: time=0 is 7:00 PM (19:00). this can be overridden
        let baseHour = window.campaignTrail_temp?.en_base_hour ?? 19;
        let currentMinutes = (baseHour * 60) + t;

        while(currentMinutes < 0) currentMinutes += 24 * 60;

        let h = Math.floor(currentMinutes / 60);
        let m = currentMinutes % 60;

        let ampm = h % 24 >= 12 ? "PM" : "AM";
        let displayH = h % 12 || 12;
        let displayM = m.toString().padStart(2, '0');

        return `${displayH}:${displayM} ${ampm} EST`;
    }

    // calc snapshot for a state
    function calculateStateSnapshot(resData, currTime, closeTime, callTime, prevSnapshot) {
      if (currTime < closeTime) {
        return {
          pk: resData.state,
          isReporting: false,
          isCalled: false,
          justCalled: false,
          flashTicks: 0,
          pctReporting: 0,
          votes: resData.result.map(r => ({ ...r, sim_votes: 0, final_votes: r.votes })),
          leader: null,
          marginPercent: 0
        };
      }

      const isCalled = (currTime >= callTime);
      let wasCalledLastTick = prevSnapshot ? prevSnapshot.isCalled : false;
      let justCalled = isCalled && !wasCalledLastTick;

      // give called states a brief flash time to attract the eye (about 1 second at default speed)
      let flashTicks = prevSnapshot ? prevSnapshot.flashTicks : 0;
      if (justCalled) flashTicks = 4;
      if (flashTicks > 0) flashTicks--;

      // reporting %
      // we use a curve so it starts slow and speeds up (or vice versa based on random speed)
      let rawProgress = (currTime - closeTime) / (callTime - closeTime);
      if (isCalled) rawProgress = 1.0;

      const biasData = stateBiases[resData.state];
      // reporting speed variance
      let adjustedProgress = Math.pow(rawProgress, biasData.reportingSpeed);
      if (adjustedProgress > 1) adjustedProgress = 1;
      if (adjustedProgress < 0) adjustedProgress = 0;

      // vote dumping logic
      // states occasionally stall and don't update their reported progress, then dump a batch
      if (!isCalled) {
        if (biasData.stagnationTicks > 0) {
            biasData.stagnationTicks--;
            adjustedProgress = biasData.lastDisplayedProgress;
        } else if (Math.random() < 0.15 && adjustedProgress < 0.95) {
            // chance to stall for 3-10 ticks (since ticks are fast)
            biasData.stagnationTicks = Math.floor(Math.random() * 8) + 3;
            adjustedProgress = biasData.lastDisplayedProgress;
        } else {
            biasData.lastDisplayedProgress = adjustedProgress;
        }
      } else {
        biasData.lastDisplayedProgress = 1.0;
      }

      // total votes counted so far
      const totalCounted = Math.floor(resData.total_votes_final * adjustedProgress);

      // vote shares with bias
      // if progress is low, bias strength is high. as progress -> 1, bias -> 0
      let decay = Math.pow(1 - adjustedProgress, 2);

      let simResults = resData.result.map(r => {
        // get actual final percentage
        let finalShare = resData.total_votes_final > 0 ? r.votes / resData.total_votes_final : 0;
        if (isNaN(finalShare)) finalShare = 0;

        let currentShare = 0;

        // only calculate shares for candidates active in this state
        if (r.votes > 0) {
          currentShare = finalShare;
          if (!isCalled) {
            // apply mirage
            if (r.candidate === biasData.biasCandidate) {
              currentShare += (biasData.biasStrength * decay);
            }

            // random noise (high noise early, low noise late)
            let noise = (Math.random() - 0.5) * 0.05 * decay;
            currentShare += noise;

            if (currentShare < 0) currentShare = 0;
          }
        }

        return {
          candidate: r.candidate,
          share: currentShare,
          final_votes: r.votes
        };
      });

      // normalize shares
      let totalShare = simResults.reduce((a, b) => a + b.share, 0);
      if (totalShare === 0) totalShare = 1;

      let finalSimulatedVotes = simResults.map(r => {
        let normalizedShare = r.share / totalShare;
        let votes = Math.floor(totalCounted * normalizedShare);

        // cap at final votes so a small candidate can't exceed their total
        if (votes > r.final_votes) {
          votes = r.final_votes;
        }

        // ensure votes don't go down from previous tick
        if (prevSnapshot) {
          let prevData = prevSnapshot.votes.find(p => p.candidate === r.candidate);
          if (prevData && votes < prevData.sim_votes) {
            votes = prevData.sim_votes;
          }
        }

        return {
          candidate: r.candidate,
          sim_votes: votes,
          percent: (normalizedShare * 100),
          final_votes: r.final_votes
        };
      });

      // find leader
      let activeSimulatedVotes = finalSimulatedVotes.filter(v => v.final_votes > 0);
      let sortedByVotes = [...activeSimulatedVotes].sort((a,b) => b.sim_votes - a.sim_votes);
      let leader = (sortedByVotes.length > 0 && sortedByVotes[0].sim_votes > 0) ? sortedByVotes[0].candidate : null;

      // calculate active margin for map shading
      let marginPct = 0;
      if (sortedByVotes.length >= 2 && totalCounted > 0) {
          marginPct = (sortedByVotes[0].sim_votes - sortedByVotes[1].sim_votes) / totalCounted;
      }

      return {
        pk: resData.state,
        isReporting: true,
        isCalled: isCalled,
        justCalled: justCalled,
        flashTicks: flashTicks,
        pctReporting: Math.floor(adjustedProgress * 100),
        votes: finalSimulatedVotes,
        leader: leader,
        marginPercent: marginPct,
        final_winner: resData.final_winner
      };
    }

    // sidebar update
    function updateStateSidebar(abbr) {
      if (!abbr) return;
      const stateObj = activeStates.find(s => s.fields.abbr === abbr);
      if (!stateObj) return;

      // read from snapshot
      const snapshot = currentTickState[stateObj.pk];
      if (!snapshot) return;

      let content = `<h3>${stateObj.fields.name}</h3>`;

      if (!snapshot.isReporting) {
        const closingTime = stateObj.fields.poll_closing_time;
        content += `<p>Polls close in ${Math.max(0, closingTime - time)} minutes.</p>`;
      } else {
        // Filter out candidates who aren't running in this state
        let activeVotes = snapshot.votes.filter(v => v.final_votes > 0);
        let sortedVotes = [...activeVotes].sort((a, b) => b.sim_votes - a.sim_votes);
        let statusMsg = `<p>${snapshot.pctReporting}% reporting</p>`;

        // too close to call status
        if (snapshot.isCalled) {
          const w = sortedCands.find(c => c.candidate === snapshot.final_winner);
          statusMsg = `<p style="font-weight:bold;">Projected winner: ${w ? w.last_name : "Unknown"} <span style='color:green'>&#10003;</span></p>`;
        } else if (snapshot.pctReporting > 85 && snapshot.marginPercent < 0.02) {
          statusMsg += `<p style="color:#d9534f; font-weight:bold; font-size: 0.9em;">TOO CLOSE TO CALL</p>`;
        } else {
          statusMsg += `<p>Counting...</p>`;
        }
        content += statusMsg;

        content += `<table style="width:100%; font-size:0.9em; margin-top:5px;">`;

        // sort by current simulated votes
        sortedVotes.forEach(row => {
          const cand = sortedCands.find(c => c.candidate === row.candidate);
          const col = cand ? cand.color : "#ccc";
          const name = cand ? cand.last_name : "Other";
          const p = row.percent.toFixed(1);

          content += `
                    <tr>
                        <td style="width:10px;"><div style="width:10px; height:10px; background-color:${col}; border-radius:30%;"></div></td>
                        <td>${name}</td>
                        <td style="text-align:right;">${formatNumbers(row.sim_votes)}</td>
                        <td style="text-align:right; font-weight:bold;">${p}%</td>
                    </tr>
                 `;
        });
        content += `</table>`;

        // raw margin tracker
        if (sortedVotes.length > 1 && sortedVotes[0].sim_votes > 0) {
            let marginVotes = sortedVotes[0].sim_votes - sortedVotes[1].sim_votes;
            content += `<p style="font-size: 0.8em; font-style: italic; margin-top: 6px;">Lead: +${formatNumbers(marginVotes)} votes</p>`;
        }

        content += `<p style="margin-top:5px; font-size:0.8em; border-top:1px solid #ddd; padding-top:2px;">${stateObj.fields.electoral_votes} Electoral Votes</p>`;
      }
      $("#state_result").html(content);
    }

    // ability to set specific start times (defaults to -60, or 6:00 PM EST)
    let enStartTime = window.campaignTrail_temp?.en_start_time ?? -60;
    let time = enStartTime;
    let winnerDeclared = false;

    // main loop
    function loop() {
      if (isPaused) return;
      if (tickRate === 0) time = 10000;

      let currentEVs = {};
      let currentPVs = {};
      let totalNationwide = 0;
      sortedCands.forEach(c => { currentEVs[c.candidate] = 0; currentPVs[c.candidate] = 0; });

      let mapStyles = {};
      let statesCalled = 0;

      // calculate snapshot for all states
      campaignTrail_temp.final_state_results.forEach(st => {
        const stateObj = stateMap.get(String(st.state));
        const abbr = stateObj.abbr;

        const snapshot = calculateStateSnapshot(st, time, stateObj.poll_closing_time, st.result_time, currentTickState[st.state]);
        currentTickState[st.state] = snapshot;

        // aggregates
        if (snapshot.isReporting) {
          snapshot.votes.forEach(r => {
            if (currentPVs[r.candidate] !== undefined) currentPVs[r.candidate] += r.sim_votes;
            totalNationwide += r.sim_votes;
          });

          // map coloring
          if (snapshot.isCalled) {
            statesCalled++;
            if (currentEVs[st.final_winner] !== undefined) currentEVs[st.final_winner] += stateObj.electoral_votes;

            const candObj = PROPS.CANDIDATES.get(String(st.final_winner));
            const c = candObj ? candObj.color_hex : "#ccc";

            // flash state brightly if it was just called
            //if (snapshot.flashTicks > 0) {
            //    mapStyles[abbr] = { fill: "#ffffff", "fill-opacity": 0.8 };
            //} else {
            mapStyles[abbr] = { fill: c, "fill-opacity": campaignTrail_temp.stateOpacity };
            //}

          } else {
            if (snapshot.leader) {
              const candObj = PROPS.CANDIDATES.get(String(snapshot.leader));
              const c = candObj ? candObj.color_hex : "#ccc";

              // dynamic opacity scaling based on margin
              let dynamicOpacity = Math.min(campaignTrail_temp.stateOpacity, 0.3 + (snapshot.marginPercent * 4.5));
              mapStyles[abbr] = { fill: c, "fill-opacity": dynamicOpacity };
            } else {
              mapStyles[abbr] = { fill: globalParam.default_map_color_hex, "fill-opacity": campaignTrail_temp.stateOpacity };
            }
          }
        } else {
          mapStyles[abbr] = { fill: globalParam.default_map_color_hex, "fill-opacity": campaignTrail_temp.stateOpacity };
        }
      });

      // top bar
      const topBarHTML = sortedCands.map(f => {
        let ev = currentEVs[f.candidate];
        let pvPct = totalNationwide > 0 ? ((currentPVs[f.candidate] / totalNationwide) * 100).toFixed(1) : "0.0";
        return `
              <li>
                <span style="color:${f.color}; background-color:${f.color}">--</span>
                ${f.last_name}: ${someStatesHaveEVs ? `${ev} / ` : ""}${pvPct}%
              </li>
            `;
      }).join("");
      $("#top_bar_list").html(topBarHTML);

      // map
      updateMapViews(mapStyles);

      // sidebar
      if (activeStateAbbr) updateStateSidebar(activeStateAbbr);

      // progress
      let maxProgressTime = 560;
      let prog = Math.max(0, Math.min(100, Math.floor(((time - enStartTime) / maxProgressTime) * 100)));
      if (statesCalled === activeStates.length) prog = 100;

      $("#progress_text").html(`
          <span id="sim_clock" style="display: inline; font-weight:bold; color:#555;">${formatClock(time)}</span><br/>
          ${prog}% reporting ${evsToWin}
      `);

      // winner check
      if (!winnerDeclared && isGeneral) {
        let winnerId = null;
        for (let cid in currentEVs) {
          if (currentEVs[cid] >= winningEV) winnerId = cid;
        }
        if (winnerId) {
          winnerDeclared = true;
          isPaused = true;
          $("#pause_play_btn").text("PLAY");

          let tempRes = [];
          for (let cid in currentEVs) tempRes.push({ candidate: Number(cid), electoral_votes: currentEVs[cid] });
          tempRes.sort((a, b) => b.electoral_votes - a.electoral_votes);
          showOutcomePopup(campaignTrail_temp.election_id, tempRes);

          $("#ok_button").off('click').click(() => {
            $("#election_night_overlay, #election_night_window").remove();
            isPaused = false;
            $("#pause_play_btn").text("PAUSE");
            loop();
          });
          return;
        }
      }

      // advance
      if (statesCalled < activeStates.length && time < 10000) {

        let currentTickRate = tickRate;
        // top of the hour linger. if time lands exactly on an hour mark, slow down
		// the tick rate heavily to process the flood of poll closings
        if (time >= 0 && time % 60 === 0 && tickRate > 0) {
            currentTickRate = tickRate * 5;
        }

        window.results_timeout = setTimeout(() => {
          time += timeIncrement;
          loop();
        }, currentTickRate);
      } else {
        $("#progress_text").html(`
          <span id="sim_clock" style="display: inline; font-weight:bold; color:#555;">${formatClock(time)}</span><br/>
          100% reporting ${evsToWin}
        `);
        handleFinalResults(10000);
      }
    }

    // map update helper
    function updateMapViews(styles) {
      const $map = $("#map_container");
      const plugin = $map.data("plugin-usmap");
      if (!plugin) return;

      plugin.options.stateSpecificStyles = styles;
      plugin.options.stateSpecificHoverStyles = styles;

      for (let abbr in styles) {
        if (plugin.stateShapes[abbr]) {
          plugin.stateShapes[abbr].attr(styles[abbr]);
        }
      }
    }
  };

  function marginTime(results, time) {
    results = [...results].sort((a, b) => b.votes - a.votes);
    if (results.length < 2) return time;
    const margin = (results[0].votes - results[1].votes) / (results[0].votes + results[1].votes);
    if (margin < 0.0025) return 480;
    if (margin < 0.005) return 460;
    if (margin < 0.01) return time > 200 ? 440 : time + 240;
    if (margin < 0.015) return time > 260 ? 440 : time + 180;
    if (margin < 0.03) return time > 270 ? 420 : time + 150;
    if (margin < 0.045) return time > 300 ? 420 : time + 120;
    if (margin < 0.066) return time > 330 ? 420 : time + 90;
    if (margin < 0.085) return time > 340 ? 420 : time + 80;
    if (margin < 0.1) return time > 350 ? 420 : time + 70;
    if (margin < 0.12) return time > 360 ? 420 : time + 60;
    if (margin < 0.14) return time > 370 ? 420 : time + 50;
    if (margin < 0.16) return time > 380 ? 420 : time + 40;
    if (margin < 0.18) return time > 390 ? 420 : time + 30;
    if (margin < 0.2) return time > 400 ? 420 : time + 20;
    if (margin < 0.25) return time > 410 ? 420 : time + 10;
    return time;
  }
})();

// The polling graph feature
(function() {
    if (window.pollgraph) return;

    const POLL = window.pollgraph = {
        metric: 'pv',
        showThirdParties: false,
        _candCache: {},

        init() {
            campaignTrail_temp.poll_history = [];

            const hookFn = (origFn, callback, resetStyles) => {
                if (!origFn) return null;
                return function() {
                    let ret = origFn.apply(this, arguments);
                    if (resetStyles) {
                        let gw = document.getElementById("game_window");
                        if (gw) {
                            gw.style.height = "";
                            gw.style.overflowY = "";
                        }
                    }
                    if (callback) callback();
                    return ret;
                };
            };

            window.questionHTML = hookFn(window.questionHTML, () => POLL.record(false), false);
            window.overallResultsHtml = hookFn(window.overallResultsHtml, () => POLL.record(true), true);

            const hooks = ["finalMapScreenHtml", "stateResultsHtml", "furtherReadingHtml"];
            for (let i = 0; i < hooks.length; i++) {
                window[hooks[i]] = hookFn(window[hooks[i]], null, true);
            }

            window.overallDetailsHtml = hookFn(window.overallDetailsHtml, () => setTimeout(POLL.injectInline, 10), false);
        },

        getCandMeta(pk) {
            if (POLL._candCache[pk]) return POLL._candCache[pk];
            let cands = campaignTrail_temp.candidate_json;
            for (let i = 0; i < cands.length; i++) {
                if (cands[i].pk == pk) {
                    let f = cands[i].fields;
                    return POLL._candCache[pk] = { name: f.last_name, color: f.color_hex };
                }
            }
            return POLL._candCache[pk] = { name: "Other", color: "#888" };
        },

        record(isFinal) {
            const ct = campaignTrail_temp;
            let label = isFinal ? "Final" : "Q" + (ct.question_number + 1);
            let history = ct.poll_history;
            if (history.length === 0) POLL._candCache = {};

            let existingIdx = history.findIndex(x => x.label === label);
            let turnData = {};

            if (isFinal && ct.final_overall_results) {
                let totalPV = 0;
                const res = ct.final_overall_results;
                for (let i = 0; i < res.length; i++) totalPV += (res[i].popular_votes || 0);
                for (let i = 0; i < res.length; i++) {
                    let c = res[i];
                    let pv = totalPV > 0 ? (c.popular_votes / totalPV) * 100 : 0;
                    if (pv >= 0.1) turnData[c.candidate] = { pv, ev: c.electoral_votes || 0 };
                }
            } else if (!isFinal && window.nn2) {
                for (let i = 0; i < window.nn2.length; i++) {
                    let c = window.nn2[i];
                    if (c.pvp * 100 >= 0.1) turnData[c.pk] = { pv: c.pvp * 100, ev: c.evvs || 0 };
                }
            } else {
                return;
            }

            let entry = { label, data: turnData };
            if (existingIdx >= 0) history[existingIdx] = entry;
            else history.push(entry);
        },

        switchMetric(m) {
            POLL.metric = m;
            let radios = document.querySelectorAll('input[name="pollMetricInline"], input[name="pollMetricLarge"]');
            for (let i = 0; i < radios.length; i++) radios[i].checked = (radios[i].value === m);

            if (document.getElementById("inlinePollGraph")) POLL.render("inlinePollGraph", "inlinePollTooltip", 888, 140, false);
            if (document.getElementById("largePollGraph")) POLL.render("largePollGraph", "largePollTooltip", 1050, 460, true);
        },

        toggleThirdParties(val) {
            POLL.showThirdParties = val;
            let cbs = document.querySelectorAll('#pollThirdPartyInline, #pollThirdPartyLarge');
            for (let i = 0; i < cbs.length; i++) cbs[i].checked = val;

            if (document.getElementById("inlinePollGraph")) POLL.render("inlinePollGraph", "inlinePollTooltip", 888, 140, false);
            if (document.getElementById("largePollGraph")) POLL.render("largePollGraph", "largePollTooltip", 1050, 460, true);
        },

        injectInline() {
            let gw = document.getElementById("game_window");
            if (gw) {
				gw.style.overflowX = "hidden";
                gw.style.overflowY = "auto";
            }

            let h4s = gw ? gw.getElementsByTagName("h4") : [];
            for (let i = 0; i < h4s.length; i++) {
                let h4 = h4s[i];
                if (h4.innerText.indexOf("Historical") !== -1) {
                    let table = h4.nextElementSibling;
                    if (table && table.tagName === "TABLE") {
                        let container = document.createElement("div");
                        container.style.cssText = "position:relative; width:100%; margin-top:20px; margin-bottom:20px;";
                        container.innerHTML = `
                            <h4 style="margin-top:20px; margin-bottom:10px; font-family:sans-serif;">Campaign Polling History</h4>
                            <div style="text-align:center; margin-bottom:8px; font-family:sans-serif; font-size:13px; color:#333;">
                                <label style="margin-right:15px; cursor:pointer; font-weight:bold;"><input type="radio" name="pollMetricInline" value="pv" ${POLL.metric === 'pv' ? 'checked' : ''} onchange="window.pollgraph.switchMetric('pv')"> Popular Vote %</label>
                                <label style="margin-right:25px; cursor:pointer; font-weight:bold;"><input type="radio" name="pollMetricInline" value="ev" ${POLL.metric === 'ev' ? 'checked' : ''} onchange="window.pollgraph.switchMetric('ev')"> Electoral Votes</label>
                                <label style="cursor:pointer; font-weight:normal; font-size:12px; color:#555;"><input type="checkbox" id="pollThirdPartyInline" ${POLL.showThirdParties ? 'checked' : ''} onchange="window.pollgraph.toggleThirdParties(this.checked)"> Show Third Parties</label>
                            </div>
                            <div style="position:relative;">
                                <canvas id="inlinePollGraph" style="cursor:pointer; background:#fdfdfd; border:1px solid #ccc; border-radius:6px; width:100%; max-width:888px; height:140px; box-shadow:inset 0 1px 3px rgba(0,0,0,0.05);"></canvas>
                                <div id="inlinePollTooltip" style="display:none; position:absolute; z-index:10; background:rgba(20,20,20,0.95); color:#fff; padding:10px; border-radius:6px; font-size:13px; font-family:sans-serif; pointer-events:none; box-shadow:0 4px 8px rgba(0,0,0,0.4); white-space:nowrap; left:0; top:0; transform:translate(0px, 0px); transition: transform 0.05s linear;"></div>
                            </div>
                            <div style="text-align:center; font-size:11px; color:#666; margin-top:5px; font-style:italic; user-select:none;">(Click graph to expand)</div>
                        `;
                        table.parentNode.insertBefore(container, table.nextSibling);

                        POLL.render("inlinePollGraph", "inlinePollTooltip", 888, 140, false);
                    }
                }
            }
        },

        render(canvasId, tooltipId, cssWidth, cssHeight, isLarge) {
            let canvas = document.getElementById(canvasId);
            let tooltip = document.getElementById(tooltipId);
            if (!canvas) return;

            let history = campaignTrail_temp.poll_history || [];
            let hLen = history.length;
            if (hLen === 0) return;

            let mKey = POLL.metric;
            let dpr = window.devicePixelRatio || 1;
            canvas.width = cssWidth * dpr;
            canvas.height = cssHeight * dpr;
            let ctx = canvas.getContext('2d');
            ctx.scale(dpr, dpr);

            let minY = 9999, maxY = -9999;
            let validCands = new Set();

            let maxPvPerCand = {};
            for (let i = 0; i < hLen; i++) {
                for (let pk in history[i].data) {
                    maxPvPerCand[pk] = Math.max(maxPvPerCand[pk] || 0, history[i].data[pk].pv);
                }
            }
            let majorCands = Object.keys(maxPvPerCand).filter(pk => maxPvPerCand[pk] > 15.0);
            if (majorCands.length < 2) {
                majorCands = Object.keys(maxPvPerCand).sort((a,b) => maxPvPerCand[b] - maxPvPerCand[a]).slice(0, 2);
            }

            for (let i = 0; i < hLen; i++) {
                let data = history[i].data;
                for (let pk in data) {
                    if (!POLL.showThirdParties && !majorCands.includes(pk)) continue;
                    let val = data[pk];
                    if ((mKey === 'pv' && val.pv >= 1.0) || (mKey === 'ev' && val.ev > 0)) validCands.add(pk);
                }
            }

            if (validCands.size === 0) {
                for (let i = 0; i < hLen; i++) {
                    for (let pk in history[i].data) validCands.add(pk);
                }
            }

            let candMeta = {};
            validCands.forEach(pk => { candMeta[pk] = POLL.getCandMeta(pk); });

            let turnCandsCache = new Array(hLen);
            for (let i = 0; i < hLen; i++) {
                let data = history[i].data;
                let turnCands = [];
                for (let pk in data) {
                    if (!validCands.has(pk)) continue;
                    let val = data[pk][mKey];
                    if (val > maxY) maxY = val;
                    if (val < minY) minY = val;
                    turnCands.push({ pk, pv: data[pk].pv, ev: data[pk].ev });
                }
                turnCands.sort((a, b) => b[mKey] - a[mKey]);
                turnCandsCache[i] = turnCands;
            }

            let range = Math.max(maxY - minY, 2);
            let padding = range * 0.15;

            minY = Math.max(0, minY - padding);
            maxY += padding;
            if (mKey === 'pv' && maxY > 100) maxY = 100;

            let stepVal = mKey === 'pv'
                ? (range <= 10 ? 2 : (range <= 30 ? 5 : 10))
                : (range <= 20 ? 5 : (range <= 100 ? 25 : (range <= 300 ? 50 : 100)));

            minY = Math.floor(minY / stepVal) * stepVal;
            maxY = Math.ceil(maxY / stepVal) * stepVal;
            if (minY === maxY) maxY += stepVal;

            let padT = 20, padB = 25, padL = mKey === 'ev' ? 45 : 40, padR = isLarge ? 110 : 60;
            let plotW = cssWidth - padL - padR, plotH = cssHeight - padT - padB;
            let stepX = hLen > 1 ? plotW / (hLen - 1) : plotW;
            let yRange = maxY - minY;

            let suffix = mKey === 'pv' ? "%" : "";
            let skipLabel = (hLen > 15 && !isLarge) ? Math.ceil(hLen / 8) : 1;
            let pointRadius = isLarge ? 5 : 3.5;

            function draw(hoverIndex) {
                ctx.clearRect(0, 0, cssWidth, cssHeight);

                ctx.fillStyle = "#333";
                ctx.font = isLarge ? "14px Arial" : "11px Arial";
                ctx.textAlign = "right";
                ctx.textBaseline = "middle";
                ctx.lineWidth = 1;

                ctx.beginPath();
                for (let i = minY; i <= maxY; i += stepVal) {
                    let y = padT + plotH - ((i - minY) / yRange) * plotH;
                    ctx.fillText(i + suffix, padL - 8, y);
                    ctx.moveTo(padL, y); ctx.lineTo(cssWidth - padR, y);
                }
                ctx.strokeStyle = "#e8e8e8";
                ctx.stroke();

                ctx.fillStyle = "#555";
                ctx.textAlign = "center";

                ctx.beginPath();
                for (let i = 0; i < hLen; i++) {
                    let x = padL + i * stepX;
                    ctx.moveTo(x, padT); ctx.lineTo(x, cssHeight - padB);
                    if (i % skipLabel === 0 || i === hLen - 1) {
                        ctx.fillText(history[i].label, x, cssHeight - padB + 14);
                    }
                }
                ctx.strokeStyle = "#f0f0f0";
                ctx.stroke();

                if (hoverIndex !== -1) {
                    let hx = padL + hoverIndex * stepX;
                    ctx.fillStyle = "rgba(0,0,0,0.04)";
                    ctx.fillRect(hx - stepX/2, padT, stepX, plotH);
                    ctx.strokeStyle = "rgba(0,0,0,0.3)";
                    ctx.lineWidth = 1;
                    ctx.setLineDash([4, 4]);
                    ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, cssHeight - padB); ctx.stroke();
                    ctx.setLineDash([]);
                }

                validCands.forEach(pk => {
                    let meta = candMeta[pk];
                    ctx.beginPath();
                    ctx.strokeStyle = meta.color;
                    ctx.lineWidth = isLarge ? 4 : 2.5;
                    ctx.lineJoin = "round";
                    ctx.lineCap = "round";

                    let hasStarted = false;
                    for (let i = 0; i < hLen; i++) {
                        let cData = history[i].data[pk];
                        if (!cData) continue;
                        let x = padL + i * stepX;
                        let y = padT + plotH - ((cData[mKey] - minY) / yRange) * plotH;

                        if (!hasStarted) { ctx.moveTo(x, y); hasStarted = true; }
                        else ctx.lineTo(x, y);
                    }

                    ctx.shadowColor = "rgba(0,0,0,0.25)";
                    ctx.shadowBlur = isLarge ? 5 : 3;
                    ctx.shadowOffsetY = isLarge ? 2 : 1;
                    ctx.stroke();
                    ctx.shadowColor = "transparent";

                    ctx.fillStyle = meta.color;
                    for (let i = 0; i < hLen; i++) {
                        let cData = history[i].data[pk];
                        if (!cData) continue;
                        let x = padL + i * stepX;
                        let y = padT + plotH - ((cData[mKey] - minY) / yRange) * plotH;

                        ctx.beginPath();
                        ctx.arc(x, y, pointRadius + (i === hoverIndex ? 2 : 0), 0, 2 * Math.PI);
                        ctx.fill();
                        ctx.strokeStyle = "#fff";
                        ctx.lineWidth = isLarge ? 1.5 : 1;
                        ctx.stroke();

                        if (i === hLen - 1) {
                            let lblX = x + (isLarge ? 10 : 6);
                            ctx.textAlign = "left";
                            ctx.font = isLarge ? "bold 13px sans-serif" : "bold 11px sans-serif";
                            ctx.lineWidth = isLarge ? 4 : 3;
                            ctx.strokeStyle = "rgba(255,255,255,0.85)";
                            ctx.strokeText(meta.name, lblX, y);
                            ctx.fillText(meta.name, lblX, y);
                        }
                    }
                });
            }

            let lastHoverIdx = -1;
            let hoverFrame = null;
            draw(-1);

            canvas.onmousemove = function(e) {
                let rect = canvas.getBoundingClientRect();
                let scaleX = canvas.width / rect.width;
                let mouseX = (e.clientX - rect.left) * scaleX / dpr;
                let mouseY = (e.clientY - rect.top) * scaleX / dpr;

                let hoverIdx = Math.round((mouseX - padL) / stepX);
                if (hoverIdx < 0) hoverIdx = 0;
                else if (hoverIdx >= hLen) hoverIdx = hLen - 1;

                if (hoverIdx !== lastHoverIdx) {
                    lastHoverIdx = hoverIdx;
                    if (hoverFrame) cancelAnimationFrame(hoverFrame);

                    hoverFrame = requestAnimationFrame(() => {
                        draw(hoverIdx);
                        if (tooltip) {
                            let pt = history[hoverIdx];
                            let html = `<strong style="font-size:1.15em; border-bottom:1px solid rgba(255,255,255,0.2); padding-bottom:4px; display:block; margin-bottom:6px;">${pt.label}</strong>`;

                            let turnCands = turnCandsCache[hoverIdx];
                            for (let i = 0; i < turnCands.length; i++) {
                                let p = turnCands[i];
                                let meta = candMeta[p.pk];
                                let mainText = mKey === 'pv' ? p.pv.toFixed(1) + "%" : p.ev + " EV";
                                let subText = mKey === 'pv' ? p.ev + " EV" : p.pv.toFixed(1) + "%";
                                html += `<div style="margin:3px 0; display:flex; align-items:center;">
                                    <span style="color:${meta.color}; font-size:1.4em; line-height:0.8; margin-right:6px;">■</span>
                                    <b style="flex-grow:1; margin-right:12px;">${meta.name}</b>
                                    <span>${mainText} <span style="color:#aaa; font-size:0.85em;">(${subText})</span></span>
                                </div>`;
                            }
                            tooltip.innerHTML = html;
                            tooltip.style.display = "block";
                        }
                    });
                }

                if (tooltip && tooltip.style.display === "block") {
                    let actualMouseX = e.clientX - rect.left;
                    let actualMouseY = e.clientY - rect.top;

                    let ttX = actualMouseX + 15;
                    let ttY = actualMouseY + 15;

                    if (ttX + tooltip.offsetWidth > rect.width) ttX = actualMouseX - tooltip.offsetWidth - 15;
                    if (ttY + tooltip.offsetHeight > rect.height) ttY = actualMouseY - tooltip.offsetHeight - 15;

                    tooltip.style.transform = `translate(${ttX}px, ${ttY}px)`;
                }
            };

            canvas.onmouseleave = function() {
                if (lastHoverIdx !== -1) {
                    lastHoverIdx = -1;
                    if (hoverFrame) cancelAnimationFrame(hoverFrame);
                    hoverFrame = requestAnimationFrame(() => draw(-1));
                    if (tooltip) tooltip.style.display = "none";
                }
            };

            if (!isLarge) canvas.onclick = POLL.openLargeModal;
        },

        openLargeModal() {
            if (document.getElementById("graphModal")) return;
            let overlay = document.createElement("div");
            overlay.id = "graphModal";
            overlay.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background-color:rgba(0,0,0,0.85); z-index:9999; display:flex; justify-content:center; align-items:center; opacity:0; transition:opacity 0.2s;";

            let container = document.createElement("div");
            container.style.cssText = "position:relative; width:95%; max-width:1100px; background-color:#fcfcfc; padding:25px; border-radius:10px; box-shadow:0 10px 40px rgba(0,0,0,0.6); transform:scale(0.95); transition:transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);";

            let closeBtn = document.createElement("button");
            closeBtn.innerHTML = "&times;";
            closeBtn.style.cssText = "position:absolute; top:12px; right:15px; cursor:pointer; width:30px; height:30px; background:#e74c3c; color:#fff; border:none; border-radius:50%; font-size:20px; font-weight:bold; line-height:30px; padding:0; text-align:center; box-shadow:0 2px 5px rgba(0,0,0,0.2);";
            closeBtn.onclick = () => {
                overlay.style.opacity = "0";
                container.style.transform = "scale(0.95)";
                setTimeout(() => document.body.removeChild(overlay), 200);
            };

            container.innerHTML = `
                <h2 style="margin:0 0 15px 0; color:#222; border-bottom:2px solid #ddd; padding-bottom:10px; font-family:sans-serif;">Campaign Polling History</h2>
                <div style="text-align:center; margin-bottom:15px; font-family:sans-serif; font-size:15px; color:#333;">
                    <label style="margin-right:25px; cursor:pointer; font-weight:bold;"><input type="radio" name="pollMetricLarge" value="pv" ${POLL.metric === 'pv' ? 'checked' : ''} onchange="window.pollgraph.switchMetric('pv')"> Popular Vote %</label>
                    <label style="margin-right:35px; cursor:pointer; font-weight:bold;"><input type="radio" name="pollMetricLarge" value="ev" ${POLL.metric === 'ev' ? 'checked' : ''} onchange="window.pollgraph.switchMetric('ev')"> Electoral Votes</label>
                    <label style="cursor:pointer; font-weight:normal; font-size:14px; color:#555;"><input type="checkbox" id="pollThirdPartyLarge" ${POLL.showThirdParties ? 'checked' : ''} onchange="window.pollgraph.toggleThirdParties(this.checked)"> Show Third Parties</label>
                </div>
                <div style="position:relative; width:100%;">
                    <canvas id="largePollGraph" style="width:100%; max-width:1050px; height:460px; display:block; margin:0 auto; cursor:crosshair; background:#fff; border-radius:8px; border:1px solid #ddd;"></canvas>
                    <div id="largePollTooltip" style="display:none; position:absolute; background:rgba(20,20,20,0.95); color:#fff; padding:12px; border-radius:8px; font-size:15px; font-family:sans-serif; pointer-events:none; box-shadow:0 5px 15px rgba(0,0,0,0.5); white-space:nowrap; left:0; top:0; transform:translate(0px, 0px); transition: transform 0.05s linear; z-index:100;"></div>
                </div>
            `;

            container.appendChild(closeBtn);
            overlay.appendChild(container);
            document.body.appendChild(overlay);

            requestAnimationFrame(() => {
                overlay.style.opacity = "1";
                container.style.transform = "scale(1)";
            });

            setTimeout(() => POLL.render("largePollGraph", "largePollTooltip", 1050, 460, true), 50);

            overlay.onclick = (e) => { if (e.target === overlay) closeBtn.click(); };
        }
    };

    POLL.init();
})();


// funny 3D effect for election night SVG, sort of
if (!document.getElementById("map-3d-styles")) {
    const style = document.createElement('style');
    style.id = "map-3d-styles";
    style.innerHTML = `
        #map_container svg path {
            transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), fill 0.5s ease;
            transform-origin: center;
            transform-box: fill-box;
        }

        .state-risen {
            transform: scale(1.05) translateY(-7px);
            filter: drop-shadow(0px 8px 4px rgba(0,0,0,0.4));
        }
    `;
    document.head.appendChild(style);
}

// wrap the existing updateUsMapStyles to apply the 'risen' class
const originalUpdateMapStyles = window.updateUsMapStyles;

window.updateUsMapStyles = function(config) {
    // run the original logic first to color the states
    originalUpdateMapStyles(config);

    if (!config || !config.stateSpecificStyles) return;

    const defaultColor = "#C9C9C9";

    Object.keys(config.stateSpecificStyles).forEach(abbr => {
        const style = config.stateSpecificStyles[abbr];
        const stateElement = document.querySelector(`#map_container svg path[name="${abbr}"]`);
        
        if (stateElement) {
            // if the state is not the default color, it means results have come in
            const isFilled = style.fill && style.fill.toUpperCase() !== defaultColor.toUpperCase();
            if (isFilled) {
                stateElement.classList.add('state-risen');
                stateElement.parentNode.appendChild(stateElement); 
            } else {
                stateElement.classList.remove('state-risen');
            }
        }
    });
};
console.log("bonk");