chrome.commands.onCommand.addListener(async (command) => {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  
  if (tabs.length === 0) return;
  
  let targetIndex;
  
  switch (command) {
    case 'switch_tab_left':
      const currentIndex = tabs.findIndex(tab => tab.active);
      targetIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
      break;
      
    case 'switch_tab_right':
      const currIdx = tabs.findIndex(tab => tab.active);
      targetIndex = currIdx < tabs.length - 1 ? currIdx + 1 : 0;
      break;
      
    case 'switch_tab_first':
      targetIndex = 0;
      break;
      
    case 'switch_tab_last':
      targetIndex = tabs.length - 1;
      break;
  }
  
  if (targetIndex !== undefined) {
    chrome.tabs.update(tabs[targetIndex].id, { active: true });
  }
});