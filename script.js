/* =========================
   1. Page elements
========================= */

const gateIntro = document.querySelector(".gate-intro");
const gateDoors = document.getElementById("gate-doors");
const gateMessage = document.getElementById("gate-message");

const openRegisterButton =
  document.getElementById("open-register-button");

const registerDialog =
  document.getElementById("register-dialog");

const closeRegisterButton =
  document.getElementById("close-register-button");

const registerForm =
  document.getElementById("register-form");

const playerNameInput =
  document.getElementById("player-name");

const nameError =
  document.getElementById("name-error");

const submitRegisterButton =
  document.getElementById("submit-register-button");

const registrationResult =
  document.getElementById("registration-result");

const registeredName =
  document.getElementById("registered-name");

const arrivalPanel =
  document.getElementById("arrival-panel");

const arrivalTitle =
  document.getElementById("arrival-title");

const ravenButton =
  document.getElementById("raven-button");

const soundButton =
  document.getElementById("sound-button");

/* =========================
   2. Audio elements
========================= */

const gateAmbience =
  document.getElementById("gate-ambience");

const gateOpenAudio =
  document.getElementById("gate-open-audio");

const ravenAudio =
  document.getElementById("raven-audio");

const stampAudio =
  document.getElementById("stamp-audio");

const audioPlayers = [
  gateAmbience,
  gateOpenAudio,
  ravenAudio,
  stampAudio
];

/* Initial volume settings */

gateAmbience.volume = 0.25;
gateOpenAudio.volume = 0.85;
ravenAudio.volume = 0.65;
stampAudio.volume = 0.75;

/* =========================
   3. Game information
========================= */

let playerName = "";
let currentStage = "gate";

let isRegistering = false;
let isRegistered = false;

let soundEnabled = false;
let soundPreferenceChosen = false;

let messageTimer = null;
let ravenInspectCount = 0;

/* =========================
   4. Event listeners
========================= */

openRegisterButton.addEventListener(
  "click",
  openRegister
);

closeRegisterButton.addEventListener(
  "click",
  closeRegister
);

registerForm.addEventListener(
  "submit",
  registerPlayer
);

playerNameInput.addEventListener(
  "input",
  clearNameError
);

registerDialog.addEventListener(
  "cancel",
  handleDialogCancel
);

ravenButton.addEventListener(
  "click",
  inspectRaven
);

soundButton.addEventListener(
  "click",
  toggleSound
);

/* =========================
   5. Registration book
========================= */

function openRegister() {
  if (isRegistering || isRegistered) {
    return;
  }

  startDefaultSound();
  clearNameError();

  registerDialog.showModal();
  playerNameInput.focus();
}

function closeRegister() {
  if (isRegistering) {
    return;
  }

  registerDialog.close();
  openRegisterButton.focus();
}

function handleDialogCancel(event) {
  /*
    Escape normally closes a dialog.
    During registration, wait for the short sequence.
  */

  if (isRegistering) {
    event.preventDefault();
  }
}

function clearNameError() {
  nameError.textContent = "";
  playerNameInput.removeAttribute("aria-invalid");
}

function registerPlayer(event) {
  /*
    Prevent the form from refreshing the page.
  */

  event.preventDefault();

  if (isRegistering || isRegistered) {
    return;
  }

  /*
    trim() removes spaces from the beginning and end.
  */

  playerName = playerNameInput.value.trim();

  if (playerName === "") {
    nameError.textContent = "Please enter your name.";
    playerNameInput.setAttribute("aria-invalid", "true");
    playerNameInput.focus();
    return;
  }

  clearNameError();

  isRegistering = true;

  playerNameInput.value = playerName;
  playerNameInput.disabled = true;

  submitRegisterButton.disabled = true;
  submitRegisterButton.textContent = "Registered";

  closeRegisterButton.disabled = true;

  /*
    textContent displays the name as plain text.
  */

  registeredName.textContent = playerName;
  registrationResult.hidden = false;

  playEffect(stampAudio);

  setTimeout(finishRegistration, 1600);
}

function finishRegistration() {
  isRegistered = true;
  isRegistering = false;

  registerDialog.close();
  closeRegisterButton.disabled = false;

  gateIntro.hidden = true;
  ravenButton.disabled = true;

  showGateMessage("Registration accepted. Welcome to Blackthorn.");

  gateDoors.classList.add("is-open");
  playEffect(gateOpenAudio);

  setTimeout(showArrival, 2600);
}

function showArrival() {
  arrivalTitle.textContent = "Welcome, " + playerName + ".";

  arrivalPanel.hidden = false;
  arrivalTitle.focus();

  ravenButton.disabled = false;
}

/* =========================
   6. Raven interaction
========================= */

function inspectRaven() {
  startDefaultSound();
  playEffect(ravenAudio);

  ravenInspectCount++;

  if (isRegistered) {
    showGateMessage(
      "The raven watches you enter. It appears unconvinced."
    );
  } else if (ravenInspectCount === 1) {
    showGateMessage(
      "The raven studies you. Apparently, even the birds expect you to sign in."
    );
  } else {
    showGateMessage(
      "Another impatient caw. The register is still waiting."
    );
  }
}
/* =========================
   7. Short messages
========================= */

function showGateMessage(message) {
  clearTimeout(messageTimer);

  gateMessage.textContent = message;

  messageTimer = setTimeout(clearGateMessage, 4500);
}

function clearGateMessage() {
  gateMessage.textContent = "";
}

/* =========================
   8. Sound controls
========================= */

function startDefaultSound() {
  /*
    Enable sound after the first relevant user action.
    Respect an earlier choice to turn sound off.
  */

  if (soundPreferenceChosen) {
    return;
  }

  soundPreferenceChosen = true;
  soundEnabled = true;

  updateSoundState();
}

function toggleSound() {
  soundPreferenceChosen = true;
  soundEnabled = !soundEnabled;

  updateSoundState();
}

function updateSoundState() {
  for (let i = 0; i < audioPlayers.length; i++) {
    audioPlayers[i].muted = !soundEnabled;

    if (!soundEnabled) {
      audioPlayers[i].pause();
    }
  }

  soundButton.textContent =
    soundEnabled ? "Sound: On" : "Sound: Off";

  soundButton.setAttribute(
    "aria-pressed",
    String(soundEnabled)
  );

 updateRoomSoundButton();
updateLibrarySoundButton();
updateRecordsSoundButton();
updateBasementSoundButton();

syncSceneMusic();
}

function startAmbience() {
  syncSceneMusic();
}

function playEffect(player) {
  if (!soundEnabled) {
    return;
  }

  /*
    Restart the effect instead of overlapping copies.
  */

  player.currentTime = 0;

  player.play().catch(function (error) {
    console.log("Sound effect could not play:", error);
  });
}
/* =========================
   9. Dormitory elements
========================= */

const enterDormitoryButton =
  document.getElementById("enter-dormitory-button");

const gateScreen =
  document.getElementById("gate-screen");

const dormitoryScreen =
  document.getElementById("dormitory-screen");

const dormitoryTitle =
  document.getElementById("dormitory-title");

const roomTask =
  document.getElementById("room-task");

const roomMessage =
  document.getElementById("room-message");

const roomSoundButton =
  document.getElementById("room-sound-button");

const handBoxButton =
  document.getElementById("hand-box-button");

const handBoxImage =
  document.getElementById("hand-box-image");

const handButton =
  document.getElementById("hand-button");

const drawerButton =
  document.getElementById("drawer-button");

const hatchButton =
  document.getElementById("hatch-button");

const dormitoryDoorButton =
  document.getElementById("dormitory-door-button");

const drawerDialog =
  document.getElementById("drawer-dialog");

const closeDrawerButton =
  document.getElementById("close-drawer-button");

const collectOpenerButton =
  document.getElementById("collect-opener-button");

const drawerMessage =
  document.getElementById("drawer-message");

const openerInventoryButton =
  document.getElementById("opener-inventory-button");

const inventoryEmpty =
  document.getElementById("inventory-empty");

/* =========================
   10. Dormitory progress
========================= */

let boxOpened = false;
let handReady = false;
let handMoving = false;

let hasLetterOpener = false;
let openerSelected = false;

let hatchOpened = false;
let dormitoryDoorUnlocked = false;
let dormitoryCompleted = false;

let inventory = [];

/* =========================
   11. Dormitory events
========================= */

enterDormitoryButton.addEventListener(
  "click",
  enterDormitory
);

handBoxButton.addEventListener(
  "click",
  openHandBox
);

handButton.addEventListener(
  "click",
  inspectHand
);

drawerButton.addEventListener(
  "click",
  openDrawer
);

closeDrawerButton.addEventListener(
  "click",
  closeDrawer
);

collectOpenerButton.addEventListener(
  "click",
  collectLetterOpener
);

openerInventoryButton.addEventListener(
  "click",
  selectLetterOpener
);

hatchButton.addEventListener(
  "click",
  inspectHatch
);

dormitoryDoorButton.addEventListener(
  "click",
  inspectDormitoryDoor
);

roomSoundButton.addEventListener(
  "click",
  toggleRoomSound
);

/* =========================
   12. Enter the room
========================= */

function enterDormitory() {
  if (currentStage !== "gate" || !isRegistered) {
    return;
  }
showGameScene("dormitory");
  clearTimeout(messageTimer);
  clearGateMessage();


  /*
    Stop entrance sounds.
    The room soundscape will be added later.
  */

  for (let i = 0; i < audioPlayers.length; i++) {
    audioPlayers[i].pause();
  }

  updateRoomSoundButton();

  roomMessage.textContent =
    "Welcome, " + playerName +
    ". A black box rests on your desk. Something inside taps once.";

  updateDormitoryTask();
  dormitoryTitle.focus();
}

/* =========================
   13. Open the black box
========================= */

function openHandBox() {
  if (handMoving) {
    return;
  }

  if (boxOpened) {
    roomMessage.textContent =
      "The box is empty. Four small air holes suggest its contents were never ordinary stationery.";
    return;
  }

  boxOpened = true;

  playEffect(boxOpenAudio);

  handBoxImage.src = "images/hand-box-open.png";
  handBoxButton.classList.add("is-open");

  /* Reveal immediately, without the old 900 ms delay. */

  revealHand();
}

function revealHand() {
  handButton.hidden = false;
  handReady = true;
  handMoving = false;
  handBoxButton.disabled = false;

  roomMessage.textContent =
    "It taps once, then points toward the door. The cuff reads H.17. A delivery note calls it your night guide.";

  updateDormitoryTask();
}

/* =========================
   14. Hand interaction
========================= */

function inspectHand() {
  if (!handReady || handMoving) {
    return;
  }

  if (dormitoryDoorUnlocked) {
    roomMessage.textContent =
      "Your guide waits beside the door, drumming its fingers impatiently.";
  } else if (hatchOpened) {
    sendHandThroughHatch();
  } else {
    roomMessage.textContent =
      "The hand points at the small cover below the door. It cannot fit through the narrow ventilation slots.";
  }
}

/* =========================
   15. Drawer and collectible
========================= */

function openDrawer() {
      playEffect(drawerOpenAudio);

  if (hasLetterOpener) {
    collectOpenerButton.hidden = true;

    drawerMessage.textContent =
      "Only a faded outline remains where the letter opener rested.";
  } else {
    collectOpenerButton.hidden = false;

    drawerMessage.textContent =
      "A letter opener. Its flat tip could slip beneath a loose metal edge.";
  }

  drawerDialog.showModal();
}

function closeDrawer() {
  drawerDialog.close();
  drawerButton.focus();
}

function collectLetterOpener() {
  if (hasLetterOpener) {
    return;
  }

  hasLetterOpener = true;
  playEffect(itemPickupAudio);
  inventory.push("letter-opener");
  updateInventoryLabel();
setInventoryOpen(true);

  collectOpenerButton.hidden = true;
  inventoryEmpty.hidden = true;
  openerInventoryButton.hidden = false;

  drawerMessage.textContent =
    "Letter opener collected. Select it in your inventory, then inspect the maintenance cover.";

  roomMessage.textContent =
    "A letter opener has been added to your inventory.";

  updateDormitoryTask();
}

/* =========================
   16. Select and use the tool
========================= */

function selectLetterOpener() {
  if (!hasLetterOpener) {
    return;
  }

  openerSelected = !openerSelected;

  openerInventoryButton.setAttribute(
    "aria-pressed",
    String(openerSelected)
  );

  if (openerSelected) {
    roomMessage.textContent =
      "Letter opener selected. Choose a place to use it.";
  } else {
    roomMessage.textContent =
      "Letter opener put away.";
  }
}

function inspectHatch() {
  if (handMoving) {
    return;
  }

  if (hatchOpened) {
    roomMessage.textContent =
      "The opening leads beneath the door.";

    return;
  }

  if (!hasLetterOpener) {
    roomMessage.textContent =
      "A small notch marks the cover's lower corner. Something thin and flat could release the clip.";
    return;
  }

  if (!openerSelected) {
    roomMessage.textContent =
      "The letter opener could fit the notch. Select it from your inventory first.";
    return;
  }

  hatchOpened = true;
  openerSelected = false;

  playEffect(doorUnlockAudio);

  openerInventoryButton.setAttribute(
    "aria-pressed",
    "false"
  );

  /*
    The tool stays in the inventory.
    It is reusable, rather than consumed.
  */

  hatchButton.hidden = true;

  roomMessage.textContent =
    "The clip releases. You lift away the cover, revealing a narrow passage.";

  updateDormitoryTask();

  if (handReady) {
    roomMessage.textContent +=
      " Your guide leans forward. Click the hand to ask for help.";
  }
}

/* =========================
   17. Hand opens the door
========================= */

function sendHandThroughHatch() {
  if (
    !handReady ||
    !hatchOpened ||
    handMoving ||
    dormitoryDoorUnlocked
  ) {
    return;
  }

  handMoving = true;
  handButton.disabled = true;
  dormitoryDoorButton.disabled = true;

  /*
    Start near the desk's lower edge.
    This avoids moving directly across the room in midair.
    The path will be refined after checking the scene.
  */

  handButton.style.left = "34%";
  handButton.style.top = "68%";
  handButton.style.width = "7%";

  roomMessage.textContent =
    "Your guide climbs down beside the desk.";

  setTimeout(moveHandToHatch, 500);
}

function moveHandToHatch() {
    playEffect(handWalkAudio);
  handButton.classList.add("is-moving");

  handButton.style.left = "66%";
  handButton.style.top = "65%";

  roomMessage.textContent =
    "The hand crosses the floor and squeezes through the opening.";

  setTimeout(hideHandInPassage, 1500);
}

function hideHandInPassage() {
  stopHandWalkSound();

  handButton.hidden = true;

  roomMessage.textContent =
    "A small click comes from the other side of the door.";

  playEffect(doorUnlockAudio);

  setTimeout(finishDoorUnlock, 1100);
}

function finishDoorUnlock() {
  dormitoryDoorUnlocked = true;
  handMoving = false;

  handButton.classList.remove("is-moving");

  handButton.style.left = "65%";
  handButton.style.top = "68%";
  handButton.style.width = "7%";

  handButton.hidden = false;
  handButton.disabled = false;
  dormitoryDoorButton.disabled = false;

  roomMessage.textContent =
    "Your guide returns. The latch is released. You can leave now.";

  updateDormitoryTask();
}

/* =========================
   18. Door and chapter ending
========================= */

function inspectDormitoryDoor() {
  if (handMoving || roomStoryActive) {
    return;
  }

  if (!dormitoryDoorUnlocked) {
    roomMessage.textContent =
      "The inside handle is missing. A faded maintenance notice identifies an old corridor-side safety latch.";

    if (handReady) {
      roomMessage.textContent +=
        " Your guide points toward the covered maintenance opening.";
    }

    return;
  }

  if (dormitoryCompleted) {
  enterLibrary();
  return;

  }

  startDormitoryStory();
}

/* =========================
   19. Task guidance
========================= */

function updateDormitoryTask() {
  if (dormitoryCompleted) {
    roomTask.textContent =
      "Next destination: the library.";
  } else if (dormitoryDoorUnlocked) {
    roomTask.textContent =
      "Inspect the door to leave your room.";
  } else if (!boxOpened) {
    roomTask.textContent =
      "Investigate the black box on your desk.";
  } else if (!handReady) {
    roomTask.textContent =
      "Wait for your guide to emerge.";
  } else if (!hasLetterOpener && !hatchOpened) {
    roomTask.textContent =
      "Search the desk for something thin and flat.";
  } else if (!hatchOpened) {
    roomTask.textContent =
      "Select the letter opener and inspect the maintenance cover.";
  } else {
    roomTask.textContent =
      "Ask your guide to investigate the open passage.";
  }
}

/* =========================
   20. Room sound control
========================= */

function updateRoomSoundButton() {
  roomSoundButton.textContent =
    soundEnabled ? "Sound: On" : "Sound: Off";

  roomSoundButton.setAttribute(
    "aria-pressed",
    String(soundEnabled)
  );
}

function toggleRoomSound() {
  toggleSound();

  /*
    The existing toggle starts the gate ambience.
    Keep it paused while inside the dormitory.
  */

  gateAmbience.pause();

  updateRoomSoundButton();
}
/* =========================
   21. Menu elements
========================= */

const gameMenu =
  document.getElementById("game-menu");

const openMenuButton =
  document.getElementById("open-menu-button");

const resumeButton =
  document.getElementById("resume-button");

const showMapButton =
  document.getElementById("show-map-button");

const menuMap =
  document.getElementById("menu-map");

const menuPlayerName =
  document.getElementById("menu-player-name");

const backTitleButton =
  document.getElementById("back-title-button");

const restartGameButton =
  document.getElementById("restart-game-button");

const continueGameButton =
  document.getElementById("continue-game-button");

const mapDormitoryButton =
  document.getElementById("map-dormitory-button");

/* Remember the scene when returning to the title. */

let savedStage = "dormitory";

/* =========================
   22. Menu events
========================= */

openMenuButton.addEventListener("click", openGameMenu);
resumeButton.addEventListener("click", closeGameMenu);
showMapButton.addEventListener("click", toggleMenuMap);

backTitleButton.addEventListener("click", returnToTitle);
restartGameButton.addEventListener("click", restartGame);

continueGameButton.addEventListener(
  "click",
  continueGame
);

mapDormitoryButton.addEventListener(
  "click",
  openDormitoryFromMap
);

/* =========================
   23. Open and close menu
========================= */

function openGameMenu() {
  /*
    Let short scripted actions finish first.
    This prevents leaving midway through a movement.
  */

  if (handMoving) {
    roomMessage.textContent =
      "Wait for your guide to finish moving.";
    return;
  }

  menuPlayerName.textContent = "Student: " + playerName;
  menuMap.hidden = true;

  gameMenu.showModal();
  resumeButton.focus();
}

function closeGameMenu() {
  gameMenu.close();

  if (currentStage === "basement") {
    basementMenuButton.focus();
  } else if (currentStage === "records") {
    recordsMenuButton.focus();
  } else if (currentStage === "library") {
    libraryMenuButton.focus();
  } else {
    openMenuButton.focus();
  }
}

function updateLocationMenu() {
  const locations = [
    {
      id: "dormitory",
      button: mapDormitoryButton,
      lockedLabel: null,
      name: "New Student Dormitory"
    },
    {
      id: "library",
      button: mapLibraryButton,
      lockedLabel: mapLibraryLocked,
      name: "Library"
    },
    {
      id: "records",
      button: mapRecordsButton,
      lockedLabel: mapRecordsLocked,
      name: "Records Office"
    },
    {
      id: "basement",
      button: mapBasementButton,
      lockedLabel: mapBasementLocked,
      name: "Basement Maintenance Room"
    }
  ];

  for (let i = 0; i < locations.length; i++) {
    const location = locations[i];

    const unlocked =
      unlockedLocations.indexOf(location.id) !== -1;

    location.button.hidden = !unlocked;
    location.button.textContent = location.name;
    location.button.removeAttribute("aria-current");

    if (location.lockedLabel !== null) {
      location.lockedLabel.hidden = unlocked;
    }

    if (currentStage === location.id) {
      location.button.textContent += " · Current";

      location.button.setAttribute(
        "aria-current",
        "location"
      );
    }
  }
}

/* =========================
   24. Return without resetting
========================= */

function returnToTitle() {
  savedStage = currentStage;

  gameMenu.close();
  hideGameScenes();

  gateScreen.hidden = false;
  gateIntro.hidden = false;
  arrivalPanel.hidden = true;

  openRegisterButton.hidden = true;
  continueGameButton.hidden = false;

  currentStage = "title";

  clearTimeout(messageTimer);
  clearGateMessage();

  if (soundEnabled) {
    startAmbience();
  }

  continueGameButton.focus();
}

function continueGame() {
  if (currentStage !== "title") {
    return;
  }

  const sceneOpened = showGameScene(savedStage);

  if (!sceneOpened) {
    showGateMessage(
      "This location is not available yet."
    );
    return;
  }



  clearTimeout(messageTimer);
  clearGateMessage();

  if (currentStage === "dormitory") {
    updateRoomSoundButton();
    updateDormitoryTask();
  }
if (currentStage === "library") {
  gateAmbience.pause();
  updateLibrarySoundButton();
}
if (currentStage === "basement") {
  updateBasementSoundButton();
}
}

/* =========================
   25. Restart with confirmation
========================= */

let restartConfirmationPending = false;
let restartConfirmationTimer = null;

function restartGame() {
  const restartButton =
    document.querySelector("#restart-game-button");

  if (!restartConfirmationPending) {
    restartConfirmationPending = true;

    restartButton.textContent =
      "Click Again to Restart";

    clearTimeout(restartConfirmationTimer);

    restartConfirmationTimer = setTimeout(
      resetRestartConfirmation,
      4000
    );

    return;
  }

  clearTimeout(restartConfirmationTimer);
  window.location.reload();
}

function resetRestartConfirmation() {
  restartConfirmationPending = false;

  document.querySelector("#restart-game-button").textContent =
    "Restart Game";
}
/* =========================
   Shared scene management
========================= */

/*
  Add future scenes here when their HTML is ready.
*/

const gameScenes = [
  {
    id: "dormitory",
    screenId: "dormitory-screen",
    titleId: "dormitory-title",
    name: "New Student Dormitory"
  }
];

let unlockedLocations = ["dormitory"];

function findScene(sceneId) {
  for (let i = 0; i < gameScenes.length; i++) {
    if (gameScenes[i].id === sceneId) {
      return gameScenes[i];
    }
  }

  return null;
}

function showGameScene(sceneId) {
  const targetScene = findScene(sceneId);

  if (targetScene === null) {
    return false;
  }

  const targetScreen =
    document.getElementById(targetScene.screenId);

  if (targetScreen === null) {
    return false;
  }

  hideGameScenes();

  gateScreen.hidden = true;
  targetScreen.hidden = false;
  currentStage = sceneId;

  const targetTitle =
    document.getElementById(targetScene.titleId);

  if (targetTitle !== null) {
    targetTitle.focus();
  }
syncSceneMusic();
  return true;
}

function hideGameScenes() {
  for (let i = 0; i < gameScenes.length; i++) {
    const screen =
      document.getElementById(gameScenes[i].screenId);

    if (screen !== null) {
      screen.hidden = true;
    }
  }
}
function openDormitoryFromMap() {
  const sceneOpened = showGameScene("dormitory");

  if (sceneOpened) {
    gameMenu.close();
    updateDormitoryTask();
    updateRoomSoundButton();
  }
}
/* =========================
   Collapsible inventory
========================= */

const inventoryToggleButton =
  document.getElementById("inventory-toggle-button");

const inventoryContent =
  document.getElementById("inventory-content");

inventoryToggleButton.addEventListener(
  "click",
  toggleInventory
);

function toggleInventory() {
  setInventoryOpen(inventoryContent.hidden);
}

function setInventoryOpen(shouldOpen) {
  inventoryContent.hidden = !shouldOpen;

  inventoryToggleButton.setAttribute(
    "aria-expanded",
    String(shouldOpen)
  );

  if (shouldOpen) {
    dormitoryScreen.classList.add("inventory-expanded");
  } else {
    dormitoryScreen.classList.remove("inventory-expanded");
  }
}

function updateInventoryLabel() {
  inventoryToggleButton.textContent =
    "Inventory · " + inventory.length;
}
/* Box sound */

const boxOpenAudio =
  document.getElementById("box-open-audio");

boxOpenAudio.volume = 0.85;

/* Include it in the existing sound controls. */

audioPlayers.push(boxOpenAudio);
boxOpenAudio.muted = !soundEnabled;

/* Load these images before the player opens the box. */

const openBoxPreload = new Image();
openBoxPreload.src = "images/hand-box-open.png";

const handPreload = new Image();
handPreload.src = "images/hand-idle.png";

/* Drawer opening sound */

const drawerOpenAudio =
  document.getElementById("drawer-open-audio");

drawerOpenAudio.volume = 0.8;

audioPlayers.push(drawerOpenAudio);
drawerOpenAudio.muted = !soundEnabled;

/* Prepare the close-up image before interaction. */

const drawerPreload = new Image();
drawerPreload.src = "images/drawer-interior.png";

/* =========================
   Auto-hide room messages
========================= */

const roomDialogue =
  document.querySelector(".room-dialogue");

let roomDialogueTimer = null;

function refreshRoomMessage() {
  clearTimeout(roomDialogueTimer);
    if (roomStoryActive) {
    roomDialogue.hidden = false;
    return;
  }

  const message = roomMessage.textContent.trim();

  if (message === "") {
    roomDialogue.hidden = true;
    return;
  }

  roomDialogue.hidden = false;

  /*
    Short messages: at least 4 seconds.
    Longer messages receive more reading time.
  */

  const displayTime = Math.max(
    4000,
    message.length * 65
  );

  roomDialogueTimer = setTimeout(
    hideRoomMessage,
    displayTime
  );
}

function hideRoomMessage() {
  roomDialogue.hidden = true;
}

/*
  Watch for changes made by the existing game functions.
  Each new message starts its own timer.
*/

const roomMessageObserver =
  new MutationObserver(refreshRoomMessage);

roomMessageObserver.observe(roomMessage, {
  childList: true,
  characterData: true,
  subtree: true
});

/* Item pickup sound */

const itemPickupAudio =
  document.getElementById("item-pickup-audio");

itemPickupAudio.volume = 0.65;

audioPlayers.push(itemPickupAudio);
itemPickupAudio.muted = !soundEnabled;
/* Hand walking sound */

const handWalkAudio =
  document.getElementById("hand-walk-audio");

handWalkAudio.volume = 0.6;
handWalkAudio.loop = true;

audioPlayers.push(handWalkAudio);
handWalkAudio.muted = !soundEnabled;

function stopHandWalkSound() {
  handWalkAudio.pause();
  handWalkAudio.currentTime = 0;
}
/* Door latch sound */

const doorUnlockAudio =
  document.getElementById("door-unlock-audio");

doorUnlockAudio.volume = 0.8;

audioPlayers.push(doorUnlockAudio);
doorUnlockAudio.muted = !soundEnabled;

/* =========================
   Dormitory ending sequence
========================= */

const roomStoryNextButton =
  document.getElementById("room-story-next-button");

let roomStoryActive = false;
let roomStoryIndex = 0;

const dormitoryEndingLines = [
  "The wall speaker crackles: “Midnight return is approaching. All loaned assistants must report to storage.”",

  "Your guide freezes. It retreats from the door and taps its numbered cuff twice.",

  "It opens a small compartment in the box's lining and pulls out an old library slip. One finger presses firmly against the library emblem."
];

roomStoryNextButton.addEventListener(
  "click",
  advanceDormitoryStory
);

function startDormitoryStory() {
  roomStoryActive = true;
  roomStoryIndex = 0;

  clearTimeout(roomDialogueTimer);

  roomDialogue.classList.add("is-story");
  roomStoryNextButton.hidden = false;

  openMenuButton.disabled = true;

  showDormitoryStoryLine();
}

function showDormitoryStoryLine() {
  roomMessage.textContent =
    dormitoryEndingLines[roomStoryIndex];

  roomDialogue.hidden = false;
}

function advanceDormitoryStory() {
  roomStoryIndex++;

  if (roomStoryIndex < dormitoryEndingLines.length) {
    showDormitoryStoryLine();
    return;
  }

  roomStoryActive = false;
  dormitoryCompleted = true;

  roomStoryNextButton.hidden = true;
  roomDialogue.classList.remove("is-story");

  openMenuButton.disabled = false;

  roomMessage.textContent =
    "You keep the library slip. Your guide waits by the door.";

  updateDormitoryTask();
  dormitoryDoorButton.focus();
}
// Library scene，图书馆场景
const libraryScreen = document.querySelector("#library-screen");
const libraryMenuButton = document.querySelector("#library-menu-button");
const librarySoundButton = document.querySelector("#library-sound-button");
const libraryMessage = document.querySelector("#library-message");
const libraryTask = document.querySelector("#library-task");

// Add the library to the shared scene list.
gameScenes.push({
  id: "library",
  screenId: "library-screen",
  titleId: "library-title",
  name: "Library"
});

libraryMenuButton.addEventListener("click", openGameMenu);
librarySoundButton.addEventListener("click", toggleLibrarySound);

function enterLibrary() {
  const sceneOpened = showGameScene("library");

  if (!sceneOpened) {
    return;
  }

  savedStage = "library";
  if (unlockedLocations.indexOf("library") === -1) {
  unlockedLocations.push("library");
}

  // Stop the gate music when entering an indoor scene.
 

  libraryTask.textContent =
    "Look around the reading table. Some records need a different light.";

  updateLibrarySoundButton();
}

function toggleLibrarySound() {
  toggleSound();

  updateLibrarySoundButton();
}

function updateLibrarySoundButton() {
  if (soundEnabled) {
    librarySoundButton.textContent = "Sound: On";
    librarySoundButton.setAttribute("aria-pressed", "true");
  } else {
    librarySoundButton.textContent = "Sound: Off";
    librarySoundButton.setAttribute("aria-pressed", "false");
  }
}
// Inspection lamp，检查灯
const inspectionLampButton =
  document.querySelector("#inspection-lamp-button");

const libraryInventoryToggle =
  document.querySelector("#library-inventory-toggle");

const libraryInventoryContent =
  document.querySelector("#library-inventory-content");

const libraryInventoryEmpty =
  document.querySelector("#library-inventory-empty");

const lampInventoryButton =
  document.querySelector("#lamp-inventory-button");

const libraryDialogue =
  document.querySelector(".library-dialogue");

let hasInspectionLamp = false;
let inspectionLampSelected = false;
let libraryMessageTimer = null;

inspectionLampButton.addEventListener("click", collectInspectionLamp);

libraryInventoryToggle.addEventListener(
  "click",
  toggleLibraryInventory
);

lampInventoryButton.addEventListener("click", selectInspectionLamp);

function collectInspectionLamp() {
  if (hasInspectionLamp) {
    return;
  }

  hasInspectionLamp = true;

  // Remove the lamp from the scene.
  inspectionLampButton.hidden = true;

  // Show the collected lamp in the inventory.
  libraryInventoryEmpty.hidden = true;
  lampInventoryButton.hidden = false;

 updateLibraryInventoryCount();
  setLibraryInventoryOpen(true);

  playEffect(itemPickupAudio);

  showLibraryMessage(
    "You picked up an inspection lamp. Its pale lens seems made for reading faded records."
  );

  libraryTask.textContent =
    "Select the inspection lamp, then examine the catalogue cabinet.";
}

function toggleLibraryInventory() {
  const isOpen =
    libraryInventoryToggle.getAttribute("aria-expanded") === "true";

  setLibraryInventoryOpen(!isOpen);
}

function setLibraryInventoryOpen(isOpen) {
  libraryInventoryContent.hidden = !isOpen;

  libraryInventoryToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
}

function selectInspectionLamp() {
  inspectionLampSelected = !inspectionLampSelected;
playEffect(lampSwitchAudio);
  lampInventoryButton.setAttribute(
    "aria-pressed",
    String(inspectionLampSelected)
  );

  if (inspectionLampSelected) {
    setLibraryInventoryOpen(false);

    showLibraryMessage(
      "Inspection lamp selected. Choose a place to examine."
    );
  } else {
    showLibraryMessage("Inspection lamp put away.");
  }
}

// Brief feedback，提示自动消失
function showLibraryMessage(message) {
  if (libraryStoryActive) {
    return;
  }

  clearTimeout(libraryMessageTimer);

  libraryMessage.textContent = message;
  libraryDialogue.hidden = false;

  const displayTime = Math.max(4000, message.length * 60);

  libraryMessageTimer = setTimeout(
    hideLibraryMessage,
    displayTime
  );
}

function hideLibraryMessage() {
  libraryDialogue.hidden = true;
}
// Catalogue card，目录卡
const catalogueCabinetButton =
  document.querySelector("#catalogue-cabinet-button");

const catalogueDialog =
  document.querySelector("#catalogue-dialog");

const closeCatalogueButton =
  document.querySelector("#close-catalogue-button");

const catalogueInstruction =
  document.querySelector("#catalogue-instruction");

const catalogueSurface =
  document.querySelector("#catalogue-surface");

const cataloguePrint =
  document.querySelector("#catalogue-print");

const catalogueLight =
  document.querySelector("#catalogue-light");

const catalogueProgress =
  document.querySelector("#catalogue-progress");

const scanCardButton =
  document.querySelector("#scan-card-button");

const catalogueClues = [
  {
    text: "SECTION · B",
    x: 20,
    y: 25,
    found: false
  },
  {
    text: "SHELF · 3",
    x: 55,
    y: 50,
    found: false
  },
  {
    text: "VOLUME · 7",
    x: 32,
    y: 78,
    found: false
  }
];

let catalogueSolved = false;

catalogueCabinetButton.addEventListener(
  "click",
  openCatalogue
);

closeCatalogueButton.addEventListener(
  "click",
  closeCatalogue
);

catalogueSurface.addEventListener(
  "pointermove",
  scanCatalogue
);

catalogueSurface.addEventListener(
  "pointerdown",
  scanCatalogue
);

catalogueSurface.addEventListener(
  "pointerleave",
  hideCatalogueLight
);

scanCardButton.addEventListener(
  "click",
  revealNextCatalogueClue
);

createCatalogueClues();

function createCatalogueClues() {
  for (let i = 0; i < catalogueClues.length; i++) {
    const clue = catalogueClues[i];
    const clueElement = document.createElement("span");

    clueElement.className = "catalogue-clue";
    clueElement.textContent = clue.text;
    clueElement.style.left = clue.x + "%";
    clueElement.style.top = clue.y + "%";

    cataloguePrint.appendChild(clueElement);
    clue.element = clueElement;
  }
}

function openCatalogue() {
    playEffect(catalogueDrawerAudio);
  setLibraryInventoryOpen(false);
  hideCatalogueLight();

  if (inspectionLampSelected) {
    catalogueInstruction.textContent =
      "Move the inspection light across the blank card. Faded marks may appear.";

    scanCardButton.hidden = catalogueSolved;
  } else {
    catalogueInstruction.textContent =
      "The card appears blank. Perhaps a different light would help.";

    scanCardButton.hidden = true;
  }

  updateCatalogueProgress();
  catalogueDialog.showModal();
}

function closeCatalogue() {
  catalogueDialog.close();
  catalogueCabinetButton.focus();
}

function hideCatalogueLight() {
  catalogueLight.hidden = true;
}

function scanCatalogue(event) {
  if (!inspectionLampSelected || catalogueSolved) {
    return;
  }

  const surfaceBounds =
    catalogueSurface.getBoundingClientRect();

  const printBounds =
    cataloguePrint.getBoundingClientRect();

  const lightX = event.clientX - surfaceBounds.left;
  const lightY = event.clientY - surfaceBounds.top;

  catalogueLight.hidden = false;
  catalogueLight.style.left = lightX + "px";
  catalogueLight.style.top = lightY + "px";

  // Find marks close to the centre of the light.
  for (let i = 0; i < catalogueClues.length; i++) {
    const clue = catalogueClues[i];

    const clueX =
      printBounds.left + printBounds.width * clue.x / 100;

    const clueY =
      printBounds.top + printBounds.height * clue.y / 100;

    const distanceX = event.clientX - clueX;
    const distanceY = event.clientY - clueY;

    const distance = Math.sqrt(
      distanceX * distanceX + distanceY * distanceY
    );

    if (distance < 65 && !clue.found) {
      revealCatalogueClue(clue);
    }
  }
}

function revealCatalogueClue(clue) {
  clue.found = true;
  clue.element.classList.add("is-found");

  updateCatalogueProgress();
}

// Keyboard and touch alternative，键盘与触屏备用操作
function revealNextCatalogueClue() {
  if (!inspectionLampSelected || catalogueSolved) {
    return;
  }

  for (let i = 0; i < catalogueClues.length; i++) {
    if (!catalogueClues[i].found) {
      revealCatalogueClue(catalogueClues[i]);
      return;
    }
  }
}

function updateCatalogueProgress() {
  let foundCount = 0;

  for (let i = 0; i < catalogueClues.length; i++) {
    if (catalogueClues[i].found) {
      foundCount++;
    }
  }

  catalogueProgress.textContent =
    "Marks discovered: " + foundCount + " / 3";

  if (foundCount === catalogueClues.length) {
    catalogueSolved = true;

    hideCatalogueLight();
    scanCardButton.hidden = true;

    catalogueInstruction.textContent =
      "The card points to the Mechanical Society yearbook.";

    catalogueProgress.textContent =
      "Section B · Shelf 3 · Volume 7";

    libraryTask.textContent =
      "Search the bookshelf: Section B, Shelf 3, Volume 7.";
  }
}
// Bookshelf and yearbook，书架与年鉴
const libraryShelfButton =
  document.querySelector("#library-shelf-button");

const shelfDialog =
  document.querySelector("#shelf-dialog");

const closeShelfButton =
  document.querySelector("#close-shelf-button");

const shelfSearchForm =
  document.querySelector("#shelf-search-form");

const archiveSection =
  document.querySelector("#archive-section");

const archiveShelf =
  document.querySelector("#archive-shelf");

const archiveVolume =
  document.querySelector("#archive-volume");

const shelfSearchMessage =
  document.querySelector("#shelf-search-message");

const yearbookDialog =
  document.querySelector("#yearbook-dialog");

const closeYearbookButton =
  document.querySelector("#close-yearbook-button");

const yearbookInventoryButton =
  document.querySelector("#yearbook-inventory-button");

let hasYearbook = false;
let yearbookReturnButton = libraryShelfButton;

libraryShelfButton.addEventListener("click", openShelfSearch);

closeShelfButton.addEventListener("click", closeShelfSearch);

shelfSearchForm.addEventListener("submit", searchForYearbook);

yearbookInventoryButton.addEventListener(
  "click",
  openYearbookFromInventory
);

closeYearbookButton.addEventListener("click", closeYearbook);

function openShelfSearch() {
  setLibraryInventoryOpen(false);

  if (hasYearbook) {
    yearbookReturnButton = libraryShelfButton;
    openYearbook();
    return;
  }

  shelfSearchMessage.textContent = "";
  shelfDialog.showModal();
  archiveSection.focus();
}

function closeShelfSearch() {
  shelfDialog.close();
  libraryShelfButton.focus();
}

function searchForYearbook(event) {
  event.preventDefault();

  const section = archiveSection.value.trim().toUpperCase();
  const shelf = archiveShelf.value.trim();
  const volume = archiveVolume.value.trim();

  if (section !== "B" || shelf !== "3" || volume !== "7") {
    shelfSearchMessage.textContent =
      "No matching volume. Check the catalogue card again.";

    return;
  }

  hasYearbook = true;

  yearbookInventoryButton.hidden = false;
  libraryInventoryEmpty.hidden = true;

  updateLibraryInventoryCount();
  playEffect(itemPickupAudio);

  shelfDialog.close();

  libraryTask.textContent =
    "Examine the yearbook. Something is missing from the society photograph.";

  yearbookReturnButton = libraryShelfButton;
  openYearbook();
}

function openYearbookFromInventory() {
  yearbookReturnButton = libraryInventoryToggle;
  openYearbook();
}

function openYearbook() {
    playEffect(bookOpenAudio);
  setLibraryInventoryOpen(false);
  yearbookDialog.showModal();
}

function closeYearbook() {
  yearbookDialog.close();
  yearbookReturnButton.focus();
}

function updateLibraryInventoryCount() {
  let itemCount = 0;

  if (hasInspectionLamp) {
    itemCount++;
  }

  if (hasYearbook) {
    itemCount++;
  }

  libraryInventoryToggle.textContent =
    "Inventory · " + itemCount;
}
// Hidden photograph piece，隐藏的照片碎片
const inspectBindingButton =
  document.querySelector("#inspect-binding-button");

const yearbookNote =
  document.querySelector("#yearbook-note");

const photoPieceButton =
  document.querySelector("#photo-piece-button");

const photoPuzzleMessage =
  document.querySelector("#photo-puzzle-message");

const placePhotoPieceButton =
  document.querySelector("#place-photo-piece-button");

let photoPieceFound = false;
let photographRestored = false;

inspectBindingButton.addEventListener(
  "click",
  inspectYearbookBinding
);

function inspectYearbookBinding() {
  if (photoPieceFound) {
    return;
  }

  photoPieceFound = true;

  playEffect(paperRustleAudio);

  // Reveal the fragment below the open yearbook.
  photoPieceButton.hidden = false;

  // This button will provide an alternative to dragging.
  placePhotoPieceButton.hidden = false;
  placePhotoPieceButton.disabled = false;

  inspectBindingButton.disabled = true;
  inspectBindingButton.textContent = "Binding Checked";

  yearbookNote.textContent =
    "A loose photograph fragment slips out from between the binding and the last page.";

  photoPuzzleMessage.textContent =
    "The fragment shows a familiar hand resting on a table. It belongs to the missing corner.";

  libraryTask.textContent =
    "Restore the missing corner of the society photograph.";
}
// Photograph puzzle，照片拼合
const photoPuzzleBoard =
  document.querySelector("#photo-puzzle-board");

const societyPhotoBase =
  document.querySelector("#society-photo-base");

const societyPhotoComplete =
  document.querySelector("#society-photo-complete");

let photoDragging = false;
let photoPointerId = null;
let photoStartX = 0;
let photoStartY = 0;

photoPieceButton.addEventListener(
  "pointerdown",
  startPhotoDrag
);

photoPieceButton.addEventListener(
  "pointermove",
  movePhotoPiece
);

photoPieceButton.addEventListener(
  "pointerup",
  finishPhotoDrag
);

photoPieceButton.addEventListener(
  "pointercancel",
  cancelPhotoDrag
);

photoPieceButton.addEventListener(
  "lostpointercapture",
  cancelPhotoDrag
);

photoPieceButton.addEventListener(
  "dragstart",
  preventPhotoImageDrag
);

placePhotoPieceButton.addEventListener(
  "click",
  restorePhotograph
);

yearbookDialog.addEventListener(
  "close",
  cancelPhotoDrag
);

function preventPhotoImageDrag(event) {
  event.preventDefault();
}

function startPhotoDrag(event) {
  if (
    !photoPieceFound ||
    photographRestored ||
    photoDragging ||
    event.button !== 0
  ) {
    return;
  }

  event.preventDefault();

  photoDragging = true;
  photoPointerId = event.pointerId;
  photoStartX = event.clientX;
  photoStartY = event.clientY;

  photoPieceButton.setPointerCapture(photoPointerId);
  photoPieceButton.classList.add("is-dragging");
  photoPuzzleBoard.classList.add("is-drop-target");

  photoPuzzleMessage.textContent =
    "Move the fragment over the missing corner, then release.";
}

function movePhotoPiece(event) {
  if (
    !photoDragging ||
    event.pointerId !== photoPointerId
  ) {
    return;
  }

  const movementX = event.clientX - photoStartX;
  const movementY = event.clientY - photoStartY;

  photoPieceButton.style.transform =
    "translate(" + movementX + "px, " + movementY + "px)";
}

function finishPhotoDrag(event) {
  if (
    !photoDragging ||
    event.pointerId !== photoPointerId
  ) {
    return;
  }

  const boardBounds =
    photoPuzzleBoard.getBoundingClientRect();

  // Accept a generous area around the missing corner.
  const nearMissingCorner =
    event.clientX >= boardBounds.left + boardBounds.width * 0.5 &&
    event.clientX <= boardBounds.right + 24 &&
    event.clientY >= boardBounds.top + boardBounds.height * 0.45 &&
    event.clientY <= boardBounds.bottom + 24;

  cancelPhotoDrag();

  if (nearMissingCorner) {
    restorePhotograph();
  } else {
    photoPuzzleMessage.textContent =
      "Not quite. Try the photograph's lower-right corner.";
  }
}

function cancelPhotoDrag() {
  const previousPointerId = photoPointerId;

  photoDragging = false;
  photoPointerId = null;

  if (
    previousPointerId !== null &&
    photoPieceButton.hasPointerCapture(previousPointerId)
  ) {
    photoPieceButton.releasePointerCapture(previousPointerId);
  }

  photoPieceButton.style.transform = "";
  photoPieceButton.classList.remove("is-dragging");
  photoPuzzleBoard.classList.remove("is-drop-target");
}

function restorePhotograph() {
  if (!photoPieceFound || photographRestored) {
    return;
  }

  cancelPhotoDrag();
  photographRestored = true;
  playEffect(photoFitAudio);
  // Show the original complete photograph for a clean fit.
  societyPhotoBase.hidden = true;
  societyPhotoComplete.hidden = false;

  photoPieceButton.hidden = true;
  placePhotoPieceButton.hidden = true;

  photoPuzzleBoard.classList.add("is-restored");

  yearbookNote.textContent =
    "The hand in the photograph wears the same distinctive wrist clasp as your guide.";

  photoPuzzleMessage.textContent =
    "Your guide was part of the Mechanical Society. Why is a society member labelled as equipment?";

  libraryTask.textContent =
    "The photograph is complete. Return to your guide.";
}
// Your guide recognises the photograph.
const libraryHandButton =
  document.querySelector("#library-hand-button");

const libraryStoryNextButton =
  document.querySelector("#library-story-next-button");

let libraryStoryActive = false;
let libraryStoryIndex = 0;
let libraryCompleted = false;

const libraryStoryLines = [
  "You show your guide the restored photograph. The hand rests its fingers beside its younger image, then taps the matching wrist clasp.",

  "Beneath the photograph, a faded caption reads: Ivo Vale, Mechanical Society. Your guide taps the name once. A student, not a piece of equipment.",

  "Ivo turns over an old library slip from the box. A stamp on its reverse reads: TEMPORARY EQUIPMENT LOAN. For the first time, you notice that the return date was never completed.",

  "He points to the Records Office listed beneath the stamp. The photograph proves he belonged here. The loan record may explain what happened."
];

libraryHandButton.addEventListener(
  "click",
  inspectLibraryGuide
);

libraryStoryNextButton.addEventListener(
  "click",
  advanceLibraryStory
);

function inspectLibraryGuide() {
  if (libraryStoryActive) {
    return;
  }

  if (libraryCompleted) {
    showLibraryMessage(
      "Ivo taps the Records Office stamp. That is where the unfinished loan was recorded."
    );

    return;
  }

  if (!photographRestored) {
    showLibraryMessage(
      "Your guide traces a rectangle on the table, then points toward the old records."
    );

    return;
  }

  startLibraryStory();
}

function startLibraryStory() {
  libraryStoryActive = true;
  libraryStoryIndex = 0;

  clearTimeout(libraryMessageTimer);
  setLibraryInventoryOpen(false);

  libraryDialogue.classList.add("is-story");
  libraryStoryNextButton.hidden = false;

  libraryMenuButton.disabled = true;
  libraryHandButton.disabled = true;

  showLibraryStoryLine();
}

function showLibraryStoryLine() {
  libraryMessage.textContent =
    libraryStoryLines[libraryStoryIndex];

  libraryDialogue.hidden = false;

  if (libraryStoryIndex === libraryStoryLines.length - 1) {
    libraryStoryNextButton.textContent = "Finish Reading";
  } else {
    libraryStoryNextButton.textContent = "Continue";
  }

  libraryStoryNextButton.focus();
}

function advanceLibraryStory() {
  libraryStoryIndex++;

  if (libraryStoryIndex < libraryStoryLines.length) {
    showLibraryStoryLine();
    return;
  }

  libraryStoryActive = false;
  libraryCompleted = true;
  const guideButtons = [
  handButton,
  libraryHandButton
];

for (let i = 0; i < guideButtons.length; i++) {
  const button = guideButtons[i];
  const label = button.querySelector(".prop-label");

  if (label !== null) {
    label.textContent = "Ivo";
  }

  button.setAttribute("aria-label", "Speak to Ivo");
}

  libraryStoryNextButton.hidden = true;
  libraryDialogue.classList.remove("is-story");

  libraryMenuButton.disabled = false;
  libraryHandButton.disabled = false;

  libraryTask.textContent =
    "Find the unfinished loan record in the Records Office.";

  showLibraryMessage(
    "Your guide has a name now: Ivo Vale."
  );

  libraryHandButton.focus();
}
// Library sound effects，图书馆音效
const lampSwitchAudio =
  document.querySelector("#lamp-switch-audio");

const paperRustleAudio =
  document.querySelector("#paper-rustle-audio");

const bookOpenAudio =
  document.querySelector("#book-open-audio");

const photoFitAudio =
  document.querySelector("#photo-fit-audio");

const catalogueDrawerAudio =
  document.querySelector("#catalogue-drawer-audio");

const libraryEffects = [
  lampSwitchAudio,
  paperRustleAudio,
  bookOpenAudio,
  photoFitAudio,
  catalogueDrawerAudio
];

lampSwitchAudio.volume = 0.85;
paperRustleAudio.volume = 0.8;
bookOpenAudio.volume = 0.85;
photoFitAudio.volume = 0.7;
catalogueDrawerAudio.volume = 0.75;

// Use the existing shared sound control.
for (let i = 0; i < libraryEffects.length; i++) {
  libraryEffects[i].muted = !soundEnabled;
  audioPlayers.push(libraryEffects[i]);
}
/* Scene music，场景背景音乐 */

const libraryMusic = new Audio("audio/library-music.wav");

libraryMusic.loop = true;
libraryMusic.preload = "auto";
libraryMusic.volume = 0.35;
libraryMusic.muted = !soundEnabled;

audioPlayers.push(libraryMusic);

const sceneMusicTracks = [
  {
    stages: ["gate", "title"],
    player: gateAmbience,
    targetVolume: 0.25,
    fadeTimer: null
  },
  {
    stages: ["library"],
    player: libraryMusic,
    targetVolume: 0.35,
    fadeTimer: null
  }
];

function syncSceneMusic() {
  for (let i = 0; i < sceneMusicTracks.length; i++) {
    const track = sceneMusicTracks[i];
    let belongsToCurrentScene = false;

    for (let j = 0; j < track.stages.length; j++) {
      if (track.stages[j] === currentStage) {
        belongsToCurrentScene = true;
      }
    }

    if (!soundEnabled) {
      clearInterval(track.fadeTimer);
      track.fadeTimer = null;
      track.player.pause();
      continue;
    }

    if (belongsToCurrentScene) {
      if (track.player.paused) {
        track.player.volume = 0;
        track.player.play().catch(handleMusicError);
      }

      fadeSceneTrack(
  track,
  track.targetVolume * musicVolumeLevel
);
    } else {
      fadeSceneTrack(track, 0);
    }
  }
}
// Smooth music transitions，音乐平滑过渡
function fadeSceneTrack(track, targetVolume) {
  clearInterval(track.fadeTimer);
  track.fadeTimer = null;

  if (track.player.paused && targetVolume === 0) {
    return;
  }

  const startVolume = track.player.volume;
  const totalSteps = 25;
  let currentStep = 0;

  track.fadeTimer = setInterval(function () {
    currentStep++;

    const progress = currentStep / totalSteps;

    const nextVolume =
      startVolume + (targetVolume - startVolume) * progress;

    track.player.volume = Math.max(
      0,
      Math.min(1, nextVolume)
    );

    if (currentStep >= totalSteps) {
      clearInterval(track.fadeTimer);
      track.fadeTimer = null;

      track.player.volume = targetVolume;

      if (targetVolume === 0) {
        track.player.pause();
      }
    }
  }, 30);
}

function handleMusicError(error) {
  console.log("Scene music could not play:", error);
}
// Separate music and effects volume，独立音量控制
const musicVolumeSlider =
  document.querySelector("#music-volume");

const effectsVolumeSlider =
  document.querySelector("#effects-volume");

const musicVolumeValue =
  document.querySelector("#music-volume-value");

const effectsVolumeValue =
  document.querySelector("#effects-volume-value");

let musicVolumeLevel = 1;

const effectVolumeSettings = [];

// Remember each effect's original balanced volume.
for (let i = 0; i < audioPlayers.length; i++) {
  let isMusic = false;

  for (let j = 0; j < sceneMusicTracks.length; j++) {
    if (audioPlayers[i] === sceneMusicTracks[j].player) {
      isMusic = true;
    }
  }

  if (!isMusic) {
    effectVolumeSettings.push({
      player: audioPlayers[i],
      baseVolume: audioPlayers[i].volume
    });
  }
}

musicVolumeSlider.addEventListener(
  "input",
  changeMusicVolume
);

effectsVolumeSlider.addEventListener(
  "input",
  changeEffectsVolume
);

function changeMusicVolume() {
  musicVolumeLevel = Number(musicVolumeSlider.value) / 100;

  musicVolumeValue.textContent =
    musicVolumeSlider.value + "%";

  syncSceneMusic();
}

function changeEffectsVolume() {
  const effectsVolumeLevel =
    Number(effectsVolumeSlider.value) / 100;

  effectsVolumeValue.textContent =
    effectsVolumeSlider.value + "%";

  for (let i = 0; i < effectVolumeSettings.length; i++) {
    const setting = effectVolumeSettings[i];

    setting.player.volume =
      setting.baseVolume * effectsVolumeLevel;
  }
}
// Library navigation
const mapLibraryButton =
  document.querySelector("#map-library-button");

const mapLibraryLocked =
  document.querySelector("#map-library-locked");

mapLibraryButton.addEventListener(
  "click",
  openLibraryFromMap
);

function toggleMenuMap() {
  updateLocationMenu();

  const shouldOpen = menuMap.hidden;
  menuMap.hidden = !shouldOpen;

  showMapButton.setAttribute(
    "aria-expanded",
    String(shouldOpen)
  );

  if (shouldOpen) {
    menuMap.scrollIntoView({
      behavior: "auto",
      block: "nearest"
    });
  }
}
function openLibraryFromMap() {
  if (unlockedLocations.indexOf("library") === -1) {
    return;
  }

  const sceneOpened = showGameScene("library");

  if (sceneOpened) {
    savedStage = "library";
    gameMenu.close();
    updateLibrarySoundButton();
  }
}
// Library exit，图书馆出口
const libraryDoorButton =
  document.querySelector("#library-door-button");

libraryDoorButton.addEventListener(
  "click",
  leaveLibrary
);

function leaveLibrary() {
  if (libraryStoryActive) {
    return;
  }

  const dialog = document.querySelector("#corridor-dialog");
  const recordsButton =
    document.querySelector("#corridor-records-button");
  const hint = document.querySelector("#corridor-hint");

  if (!dialog || !recordsButton || !hint) {
    showLibraryMessage(
      "The corridor choices are missing. Please check the corridor HTML."
    );
    return;
  }

  clearTimeout(libraryMessageTimer);
  libraryDialogue.hidden = true;
  setLibraryInventoryOpen(false);

  recordsButton.disabled = !libraryCompleted;

  if (libraryCompleted) {
    hint.textContent =
      "Choose a destination. Your progress will be kept.";
  } else if (photographRestored) {
    hint.textContent =
      "Show the restored photograph to Ivo to discover the Records Office.";
  } else {
    hint.textContent =
      "Investigate the society photograph to discover the Records Office.";
  }

  dialog.showModal();
}
// Records Office navigation，档案室导航
const recordsScreen =
  document.querySelector("#records-screen");

const recordsMenuButton =
  document.querySelector("#records-menu-button");

const recordsSoundButton =
  document.querySelector("#records-sound-button");

const recordsDoorButton =
  document.querySelector("#records-door-button");

const recordsTask =
  document.querySelector("#records-task");

const recordsMessage =
  document.querySelector("#records-message");

const recordsDialogue =
  document.querySelector(".records-dialogue");

let recordsMessageTimer = null;

gameScenes.push({
  id: "records",
  screenId: "records-screen",
  titleId: "records-title",
  name: "Records Office"
});

recordsMenuButton.addEventListener("click", openGameMenu);
recordsSoundButton.addEventListener("click", toggleSound);
recordsDoorButton.addEventListener("click", openRecordsCorridor);

function enterRecordsOffice() {
  if (!libraryCompleted) {
    return;
  }

  const sceneOpened = showGameScene("records");

  if (!sceneOpened) {
    return;
  }

  savedStage = "records";

  if (unlockedLocations.indexOf("records") === -1) {
    unlockedLocations.push("records");
  }

  updateRecordsSoundButton();

  showRecordsMessage(
    "Ivo points toward the large drawer. Somewhere inside, his name is filed under equipment."
  );
}

function returnToLibrary() {
  const sceneOpened = showGameScene("library");

  if (!sceneOpened) {
    return;
  }

  savedStage = "library";

  clearTimeout(recordsMessageTimer);
  recordsDialogue.hidden = true;

  updateLibrarySoundButton();
}

function updateRecordsSoundButton() {
  recordsSoundButton.textContent =
    soundEnabled ? "Sound: On" : "Sound: Off";

  recordsSoundButton.setAttribute(
    "aria-pressed",
    String(soundEnabled)
  );
}

function showRecordsMessage(message) {
  if (recordsStoryActive) {
    return;
  }

  clearTimeout(recordsMessageTimer);

  recordsMessage.textContent = message;
  recordsDialogue.hidden = false;

  const displayTime = Math.max(4000, message.length * 60);

  recordsMessageTimer = setTimeout(
    hideRecordsMessage,
    displayTime
  );
}

function hideRecordsMessage() {
  recordsDialogue.hidden = true;
}
// Corridor choices，走廊方向选择
function handleCorridorChoice(event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const dialog = document.querySelector("#corridor-dialog");

  if (button.id === "corridor-dormitory-button") {
    dialog.close();

    if (showGameScene("dormitory")) {
      savedStage = "dormitory";
      updateDormitoryTask();
      updateRoomSoundButton();
    }
  } else if (button.id === "corridor-records-button") {
    if (!libraryCompleted) {
      return;
    }

    dialog.close();
    enterRecordsOffice();
  } else if (button.id === "close-corridor-button") {
    dialog.close();
    libraryDoorButton.focus();
  }
}

const corridorChoiceDialog =
  document.querySelector("#corridor-dialog");

if (corridorChoiceDialog) {
  corridorChoiceDialog.addEventListener(
    "click",
    handleCorridorChoice
  );
}
// Loan record investigation，借用档案调查
const recordsDrawerButton =
  document.querySelector("#records-drawer-button");

const loanRecordDialog =
  document.querySelector("#loan-record-dialog");

const closeLoanRecordButton =
  document.querySelector("#close-loan-record-button");

const recordReviewMessage =
  document.querySelector("#record-review-message");

let loanRecordFound = false;

recordsDrawerButton.addEventListener(
  "click",
  openLoanRecord
);

closeLoanRecordButton.addEventListener(
  "click",
  closeLoanRecord
);

function openLoanRecord() {
  playEffect(catalogueDrawerAudio);

  clearTimeout(recordsMessageTimer);
  recordsDialogue.hidden = true;

  if (!loanRecordFound) {
    loanRecordFound = true;

    recordsTask.textContent =
      "Compare Ivo's loan record with the restored photograph.";
  }

  loanRecordDialog.showModal();
}

function closeLoanRecord() {
  loanRecordDialog.close();
  recordsDrawerButton.focus();
}
refreshRoomMessage();
const verifyRecordButton =
  document.querySelector("#verify-record-button");

const correctRecordButton =
  document.querySelector("#correct-record-button");

const recordPhotoEvidence =
  document.querySelector("#record-photo-evidence");

let recordVerified = false;

verifyRecordButton.addEventListener(
  "click",
  verifyLoanRecord
);

function verifyLoanRecord() {
  if (recordVerified) {
    return;
  }

  if (!photographRestored) {
    recordReviewMessage.textContent =
      "Restore the society photograph in the library first.";
    return;
  }

  recordVerified = true;

  playEffect(paperRustleAudio);

  recordPhotoEvidence.hidden = false;
  recordClassificationPanel.hidden = false;

  verifyRecordButton.disabled = true;
  verifyRecordButton.textContent = "Evidence Reviewed";

  recordReviewMessage.textContent =
    "The name and wrist clasp match. Review the evidence and correct the filing below.";

  recordsTask.textContent =
    "Move Ivo's record from Equipment to Students.";

  recordClassificationPanel.scrollIntoView({
    behavior: "auto",
    block: "nearest"
  });
}
const correctionStampButton =
  document.querySelector("#correction-stamp-button");

const recordClassification =
  document.querySelector("#record-classification");

const recordCorrectionMark =
  document.querySelector("#record-correction-mark");

let correctionStampSelected = false;
let recordCorrected = false;

correctionStampButton.addEventListener(
  "click",
  collectCorrectionStamp
);
correctRecordButton.addEventListener(
  "click",
  correctLoanRecord
);

function selectCorrectionStamp() {
  if (!hasCorrectionStamp) {
    return;
  }
  if (recordVerified && !recordReclassified) {
  showRecordsMessage(
    "Move Ivo's record into Students before selecting the stamp."
  );
  return;
}

  if (recordCorrected) {
    showRecordsMessage(
      "The record has already been corrected."
    );
    return;
  }

  if (!recordVerified) {
    showRecordsMessage(
      "Verify Ivo's identity using the photograph first."
    );
    return;
  }

  correctionStampSelected = !correctionStampSelected;

  stampInventoryButton.setAttribute(
    "aria-pressed",
    String(correctionStampSelected)
  );

  correctRecordButton.hidden = !correctionStampSelected;

  if (correctionStampSelected) {
    setRecordsInventoryOpen(false);

    recordsTask.textContent =
      "Open the loan record and stamp the correction.";

    showRecordsMessage(
      "Correction stamp selected. Open the loan record."
    );
  } else {
    showRecordsMessage("Correction stamp put away.");
  }
}

function correctLoanRecord() {
if (
  !recordVerified ||
  !recordReclassified ||
  !correctionStampSelected ||
  recordCorrected
) {
  return;
}

  recordCorrected = true;
  classificationMessage.textContent =
  "Correction confirmed. Ivo Vale is registered as a student.";
  correctionStampSelected = false;

  playEffect(stampAudio);

  recordClassification.textContent = "Student";
  recordClassification.classList.add("is-corrected");

  recordCorrectionMark.hidden = false;
  recordCorrectionMark.classList.add("is-stamped");

 stampInventoryButton.setAttribute(
  "aria-pressed",
  "false"
);

  correctRecordButton.hidden = true;

  recordReviewMessage.textContent =
    "Classification corrected. Release the wrist clasp at the basement mechanism to close the loan.";

  recordsTask.textContent =
    "The record is corrected. Speak to Ivo.";

  recordCorrectionMark.scrollIntoView({
    behavior: "auto",
    block: "nearest"
  });
}
const recordsHandButton =
  document.querySelector("#records-hand-button");

const recordsStoryNextButton =
  document.querySelector("#records-story-next-button");

let recordsStoryActive = false;
let recordsStoryIndex = 0;
let recordsCompleted = false;

const recordsStoryLines = [
  "Ivo rests his fingers beside the corrected word: STUDENT. He pauses, then taps it twice.",

  "He raises his wrist. The record has changed, but the clasp is still linked to the academy's control mechanism.",

  "The release instructions point to the basement maintenance room. Disconnecting the clasp's control link will close the unfinished loan.",

  "Ivo points toward the corridor. You have restored his identity. Now you must release the control that remains."
];

recordsHandButton.addEventListener(
  "click",
  inspectRecordsGuide
);

recordsStoryNextButton.addEventListener(
  "click",
  advanceRecordsStory
);

function inspectRecordsGuide() {
  if (recordsStoryActive) {
    return;
  }

  if (recordsCompleted) {
    showRecordsMessage(
      "Ivo raises his wrist clasp. The release mechanism is in the basement."
    );
    return;
  }

  if (!recordCorrected) {
    showRecordsMessage(
      "Ivo taps his clasp, then points toward the loan record."
    );
    return;
  }

  recordsStoryActive = true;
  recordsStoryIndex = 0;

  clearTimeout(recordsMessageTimer);
  setRecordsInventoryOpen(false);

  recordsDialogue.classList.add("is-story");
  recordsStoryNextButton.hidden = false;

  setRecordsStoryControls(true);
  showRecordsStoryLine();
}

function setRecordsStoryControls(disabled) {
  recordsMenuButton.disabled = disabled;
  recordsDoorButton.disabled = disabled;
  recordsDrawerButton.disabled = disabled;
  correctionStampButton.disabled = disabled;
  recordsHandButton.disabled = disabled;
}

function showRecordsStoryLine() {
  recordsMessage.textContent =
    recordsStoryLines[recordsStoryIndex];

  recordsDialogue.hidden = false;

  if (recordsStoryIndex === recordsStoryLines.length - 1) {
    recordsStoryNextButton.textContent = "Finish Reading";
  } else {
    recordsStoryNextButton.textContent = "Continue";
  }

  recordsStoryNextButton.focus();
}

function advanceRecordsStory() {
  if (!recordsStoryActive) {
    return;
  }

  recordsStoryIndex++;

  if (recordsStoryIndex < recordsStoryLines.length) {
    showRecordsStoryLine();
    return;
  }

  recordsStoryActive = false;
  recordsCompleted = true;

  recordsStoryNextButton.hidden = true;
  recordsDialogue.classList.remove("is-story");

  setRecordsStoryControls(false);

  recordsTask.textContent =
    "Next destination: the basement maintenance room.";

  showRecordsMessage(
    "The record is corrected. One final mechanism remains."
  );

  recordsHandButton.focus();
}
const recordsInventoryToggle =
  document.querySelector("#records-inventory-toggle");

const recordsInventoryContent =
  document.querySelector("#records-inventory-content");

const recordsInventoryEmpty =
  document.querySelector("#records-inventory-empty");

const stampInventoryButton =
  document.querySelector("#stamp-inventory-button");

let hasCorrectionStamp = false;

recordsInventoryToggle.addEventListener(
  "click",
  toggleRecordsInventory
);

stampInventoryButton.addEventListener(
  "click",
  selectCorrectionStamp
);

function toggleRecordsInventory() {
  setRecordsInventoryOpen(recordsInventoryContent.hidden);
}

function setRecordsInventoryOpen(isOpen) {
  recordsInventoryContent.hidden = !isOpen;

  recordsInventoryToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
}

function collectCorrectionStamp() {
  if (hasCorrectionStamp) {
    return;
  }

  hasCorrectionStamp = true;

  correctionStampButton.hidden = true;
  recordsInventoryEmpty.hidden = true;
  stampInventoryButton.hidden = false;

  recordsInventoryToggle.textContent = "Inventory · 1";

  playEffect(itemPickupAudio);
  setRecordsInventoryOpen(true);

  showRecordsMessage(
    "Correction stamp collected. Select it in your inventory when you are ready."
  );
}
const mapRecordsButton =
  document.querySelector("#map-records-button");

const mapRecordsLocked =
  document.querySelector("#map-records-locked");

mapRecordsButton.addEventListener(
  "click",
  openRecordsFromMap
);

function openRecordsFromMap() {
  if (unlockedLocations.indexOf("records") === -1) {
    return;
  }

  if (showGameScene("records")) {
    savedStage = "records";
    gameMenu.close();
    updateRecordsSoundButton();
  }
}
const recordClassificationPanel =
  document.querySelector("#record-classification-panel");

const ivoRecordCard =
  document.querySelector("#ivo-record-card");

const studentRecords =
  document.querySelector("#student-records");

const classificationMessage =
  document.querySelector("#classification-message");

const moveRecordButton =
  document.querySelector("#move-record-button");

let recordReclassified = false;

ivoRecordCard.addEventListener("dragstart", startRecordDrag);
studentRecords.addEventListener("dragover", allowRecordDrop);
studentRecords.addEventListener("dragleave", leaveRecordTarget);
studentRecords.addEventListener("drop", dropStudentRecord);
ivoRecordCard.addEventListener("dragend", leaveRecordTarget);

moveRecordButton.addEventListener(
  "click",
  reclassifyIvoRecord
);

function startRecordDrag(event) {
  if (!recordVerified || recordReclassified) {
    event.preventDefault();
    return;
  }

  event.dataTransfer.setData("text/plain", "ivo-record");
  event.dataTransfer.effectAllowed = "move";
}

function allowRecordDrop(event) {
  if (!recordVerified || recordReclassified) {
    return;
  }

  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  studentRecords.classList.add("is-over");
}

function leaveRecordTarget() {
  studentRecords.classList.remove("is-over");
}

function dropStudentRecord(event) {
  event.preventDefault();
  leaveRecordTarget();

  const draggedRecord =
    event.dataTransfer.getData("text/plain");

  if (draggedRecord === "ivo-record") {
    reclassifyIvoRecord();
  }
}

function reclassifyIvoRecord() {
  if (!recordVerified || recordReclassified) {
    return;
  }

  recordReclassified = true;

  studentRecords.appendChild(ivoRecordCard);
  studentRecords.classList.add("is-filed");

  ivoRecordCard.draggable = false;
  ivoRecordCard.disabled = true;
  moveRecordButton.hidden = true;

  playEffect(paperRustleAudio);

  classificationMessage.textContent =
    "Filed under Students. Apply the correction stamp to confirm.";

  recordReviewMessage.textContent =
    "Reclassification prepared. Awaiting the correction stamp.";

  recordsTask.textContent =
    "Select the correction stamp, then confirm the new classification.";
}

const basementMenuButton =
  document.querySelector("#basement-menu-button");

const basementSoundButton =
  document.querySelector("#basement-sound-button");

const basementDoorButton =
  document.querySelector("#basement-door-button");

const recordsCorridorDialog =
  document.querySelector("#records-corridor-dialog");

const recordsToLibraryButton =
  document.querySelector("#records-to-library-button");

const recordsToBasementButton =
  document.querySelector("#records-to-basement-button");

const closeRecordsCorridorButton =
  document.querySelector("#close-records-corridor-button");

const recordsCorridorHint =
  document.querySelector("#records-corridor-hint");

gameScenes.push({
  id: "basement",
  screenId: "basement-screen",
  titleId: "basement-title",
  name: "Basement Maintenance Room"
});

recordsToLibraryButton.addEventListener(
  "click",
  chooseLibraryFromRecords
);

recordsToBasementButton.addEventListener(
  "click",
  chooseBasementFromRecords
);

closeRecordsCorridorButton.addEventListener(
  "click",
  closeRecordsCorridor
);

basementDoorButton.addEventListener(
  "click",
  returnToRecordsOffice
);

basementMenuButton.addEventListener("click", openGameMenu);
basementSoundButton.addEventListener("click", toggleSound);

function openRecordsCorridor() {
  if (recordsStoryActive) {
    return;
  }

  setRecordsInventoryOpen(false);

  recordsToBasementButton.disabled = !recordsCompleted;

  if (recordsCompleted) {
    recordsCorridorHint.textContent =
      "Choose a destination. Your progress will be kept.";
  } else {
    recordsCorridorHint.textContent =
      "Basement locked. Correct the record and speak to Ivo first.";
  }

  recordsCorridorDialog.showModal();
}

function chooseLibraryFromRecords() {
  recordsCorridorDialog.close();
  returnToLibrary();
}

function chooseBasementFromRecords() {
  if (!recordsCompleted) {
    return;
  }

  if (!showGameScene("basement")) {
    return;
  }

  recordsCorridorDialog.close();
  savedStage = "basement";

  if (unlockedLocations.indexOf("basement") === -1) {
    unlockedLocations.push("basement");
  }

  clearTimeout(recordsMessageTimer);
  recordsDialogue.hidden = true;

  updateBasementSoundButton();

  document.querySelector("#basement-title").focus();
}

function closeRecordsCorridor() {
  recordsCorridorDialog.close();
  recordsDoorButton.focus();
}

function returnToRecordsOffice() {
  if (!showGameScene("records")) {
    return;
  }

  savedStage = "records";
  updateRecordsSoundButton();
}

function updateBasementSoundButton() {
  basementSoundButton.textContent =
    soundEnabled ? "Sound: On" : "Sound: Off";

  basementSoundButton.setAttribute(
    "aria-pressed",
    String(soundEnabled)
  );
}
const basementControllerButton =
  document.querySelector("#basement-controller-button");

const basementControlPanel =
  document.querySelector("#basement-control-panel");

const basementHoldButton =
  document.querySelector("#basement-hold-button");

const basementClosePanelButton =
  document.querySelector("#basement-close-panel-button");

const basementLockProgress =
  document.querySelector("#basement-lock-progress");

const basementLockStatus =
  document.querySelector("#basement-lock-status");

const basementControlTether =
  document.querySelector("#basement-control-tether");

const basementTask =
  document.querySelector("#basement-task");

let basementLockAmount = 0;
let basementLockTimer = null;
let basementHolding = false;
let basementInput = null;
let basementPointerId = null;
let basementConnectionReleased = false;

basementControllerButton.addEventListener(
  "click",
  openBasementControl
);

basementClosePanelButton.addEventListener(
  "click",
  closeBasementControl
);

basementHoldButton.addEventListener("pointerdown", pressBasementControl);
basementHoldButton.addEventListener("pointerup", releaseBasementControl);
basementHoldButton.addEventListener("pointercancel", cancelBasementHold);
basementHoldButton.addEventListener("lostpointercapture", cancelBasementHold);
basementHoldButton.addEventListener("keydown", pressBasementKey);
basementHoldButton.addEventListener("keyup", releaseBasementKey);
basementHoldButton.addEventListener("blur", cancelBasementHold);

document.addEventListener("visibilitychange", function () {
  if (document.hidden) {
    cancelBasementHold();
  }
});

function openBasementControl() {
  basementControlPanel.hidden = false;
  basementHoldButton.focus();
}

function closeBasementControl() {
  cancelBasementHold();
  basementControlPanel.hidden = true;
  basementControllerButton.focus();
}

function beginBasementHold(inputType) {
  basementHolding = true;
  basementInput = inputType;

  basementHoldButton.classList.add("is-held");

  if (basementLockAmount === 100) {
    basementLockStatus.textContent =
      "Lock disengaged. Let go to disconnect.";
    return;
  }

  basementLockStatus.textContent =
    "Disengaging the control lock...";

  clearInterval(basementLockTimer);

  basementLockTimer = setInterval(function () {
    basementLockAmount = Math.min(100, basementLockAmount + 2);
    basementLockProgress.value = basementLockAmount;

    if (basementLockAmount === 100) {
      clearInterval(basementLockTimer);
      basementLockTimer = null;

      basementLockStatus.textContent =
        "Lock disengaged. Let go to disconnect.";

      basementHoldButton.textContent = "Let Go";
    }
  }, 40);
}

function pressBasementControl(event) {
  if (
    event.button !== 0 ||
    basementHolding ||
    basementConnectionReleased
  ) {
    return;
  }

  event.preventDefault();

  basementHoldButton.focus();
  basementPointerId = event.pointerId;

  basementHoldButton.setPointerCapture(event.pointerId);
  beginBasementHold("pointer");
}

function releaseBasementControl(event) {
  if (
    basementInput === "pointer" &&
    event.pointerId === basementPointerId
  ) {
    finishBasementHold();
  }
}

function pressBasementKey(event) {
  if (event.key !== " " && event.key !== "Enter") {
    return;
  }

  event.preventDefault();

  if (
    event.repeat ||
    basementHolding ||
    basementConnectionReleased
  ) {
    return;
  }

  beginBasementHold("keyboard");
}

function releaseBasementKey(event) {
  if (event.key !== " " && event.key !== "Enter") {
    return;
  }

  event.preventDefault();

  if (basementInput === "keyboard") {
    finishBasementHold();
  }
}

function finishBasementHold() {
  if (!basementHolding) {
    return;
  }

  cancelBasementHold();

  if (basementLockAmount < 100) {
    basementLockStatus.textContent =
      "Progress saved. Hold again to continue.";
    return;
  }

  basementConnectionReleased = true;
  basementControlTether.hidden = true;

  basementHoldButton.disabled = true;
  basementHoldButton.textContent = "Control Disconnected";

  basementLockStatus.textContent =
    "The control tether is disconnected.";

  basementTask.textContent =
    "Ivo can now move independently toward the release lever.";
    startBasementJourney();
}

function cancelBasementHold() {
  clearInterval(basementLockTimer);
  basementLockTimer = null;

  const previousPointerId = basementPointerId;

  basementHolding = false;
  basementInput = null;
  basementPointerId = null;

  basementHoldButton.classList.remove("is-held");

  if (
    previousPointerId !== null &&
    basementHoldButton.hasPointerCapture(previousPointerId)
  ) {
    basementHoldButton.releasePointerCapture(previousPointerId);
  }

  if (!basementConnectionReleased) {
    basementLockStatus.textContent =
      basementLockAmount === 100
        ? "Lock disengaged. Hold and release to disconnect."
        : "Progress saved. Hold to continue.";
  }
}
const basementHandButton =
  document.querySelector("#basement-hand-button");

const basementLeverImage =
  document.querySelector("#basement-lever-image");

const basementDialogue =
  document.querySelector(".basement-dialogue");

const basementMessage =
  document.querySelector("#basement-message");

const basementEnding =
  document.querySelector("#basement-ending");

const basementEndingTitle =
  document.querySelector("#basement-ending-title");

const basementEndingMenuButton =
  document.querySelector("#basement-ending-menu-button");

let basementJourneyStarted = false;
let basementCompleted = false;

const activeLeverPreload = new Image();
activeLeverPreload.src = "images/release-lever-active.png";

basementEndingMenuButton.addEventListener(
  "click",
  openGameMenu
);

function showBasementNarration(message) {
  basementMessage.textContent = message;
  basementDialogue.hidden = false;
}

function startBasementJourney() {
  if (basementJourneyStarted) {
    return;
  }

  basementJourneyStarted = true;

  // The shared menu already checks this movement flag.
  handMoving = true;

  basementMenuButton.disabled = true;
  basementDoorButton.disabled = true;
  basementControllerButton.disabled = true;
  basementHandButton.disabled = true;

  basementControlPanel.hidden = true;
  basementHandButton.classList.add("is-moving");

  showBasementNarration(
    "The tether falls away. Ivo climbs down from the table."
  );

  basementHandButton.style.left = "55%";
  basementHandButton.style.top = "73%";
  basementHandButton.style.width = "6%";

  playEffect(handWalkAudio);

  setTimeout(moveBasementHandToPassage, 1700);
}

function moveBasementHandToPassage() {
  showBasementNarration(
    "He crosses the floor toward the opening beneath the bars."
  );

  basementHandButton.style.left = "78%";
  basementHandButton.style.top = "71%";

  setTimeout(enterBasementPassage, 1700);
}

function enterBasementPassage() {
  stopHandWalkSound();

  basementHandButton.style.opacity = "0";

  showBasementNarration(
    "Ivo slips through the narrow passage."
  );

  setTimeout(reachBasementLever, 600);
}

function reachBasementLever() {
  // Reposition while invisible, then reveal beyond the bars.
  basementHandButton.classList.remove("is-moving");

  basementHandButton.style.left = "83%";
  basementHandButton.style.top = "47%";
  basementHandButton.style.width = "4%";

  setTimeout(function () {
    basementHandButton.style.opacity = "1";

    showBasementNarration(
      "Beyond the bars, Ivo reaches for the release lever."
    );

    setTimeout(activateBasementLever, 1000);
  }, 50);
}

function activateBasementLever() {
  basementLeverImage.src = "images/release-lever-active.png";

  playEffect(doorUnlockAudio);

  basementLockStatus.textContent = "Control link released";

  showBasementNarration(
    "Ivo pulls the lever. The mechanism disconnects the clasp's control link."
  );

  setTimeout(beginBasementReturn, 1600);
}

function beginBasementReturn() {
  basementHandButton.style.opacity = "0";

showBasementNarration(
  "The clasp remains, but it no longer controls him. Ivo turns back by choice."
);

  setTimeout(function () {
    basementHandButton.style.left = "78%";
    basementHandButton.style.top = "71%";
    basementHandButton.style.width = "6%";

    basementHandButton.classList.add("is-moving");

    setTimeout(function () {
      basementHandButton.style.opacity = "1";
      basementHandButton.style.left = "55%";
      basementHandButton.style.top = "73%";

      playEffect(handWalkAudio);

      setTimeout(returnBasementHandToTable, 1700);
    }, 50);
  }, 400);
}

function returnBasementHandToTable() {
  basementHandButton.style.left = "34%";
  basementHandButton.style.top = "63%";
  basementHandButton.style.width = "9%";

  setTimeout(finishBasementJourney, 1700);
}

function finishBasementJourney() {
  stopHandWalkSound();

  basementCompleted = true;
  handMoving = false;

  basementHandButton.classList.remove("is-moving");

  basementMenuButton.disabled = false;
  basementDoorButton.disabled = false;
  basementHandButton.disabled = false;

  basementDialogue.hidden = true;

  basementTask.textContent =
    "The loan is closed. Ivo stays by choice.";

  basementEnding.hidden = false;
  basementEndingTitle.focus();
}
const mapBasementButton =
  document.querySelector("#map-basement-button");

const mapBasementLocked =
  document.querySelector("#map-basement-locked");

mapBasementButton.addEventListener(
  "click",
  openBasementFromMap
);

function openBasementFromMap() {
  if (
    handMoving ||
    unlockedLocations.indexOf("basement") === -1
  ) {
    return;
  }

  if (showGameScene("basement")) {
    savedStage = "basement";
    gameMenu.close();
    updateBasementSoundButton();
  }
}
const creditsDialog =
  document.querySelector("#credits-dialog");

const openCreditsButton =
  document.querySelector("#open-credits-button");

const closeCreditsButton =
  document.querySelector("#close-credits-button");

openCreditsButton.addEventListener("click", openCredits);
closeCreditsButton.addEventListener("click", closeCredits);

function openCredits() {
  creditsDialog.showModal();
  closeCreditsButton.focus();
}

function closeCredits() {
  creditsDialog.close();
  openCreditsButton.focus();
}