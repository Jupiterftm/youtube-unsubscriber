(async function () {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const buttons = Array.from(document.querySelectorAll('button')).filter(
    (btn) => btn.getAttribute('aria-label')?.startsWith('Unsubscribe from') || btn.textContent.trim() === 'Subscribed'
  );

  console.log(`${buttons.length} channels found.`);

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].click();
    await sleep(600);
    const confirmBtn = Array.from(document.querySelectorAll('button')).find(
      (btn) => btn.getAttribute('aria-label') === 'Unsubscribe' || btn.textContent.trim() === 'Unsubscribe'
    );
    if (confirmBtn) {
      confirmBtn.click();
      console.log(`Unsubscribed ${i + 1}/${buttons.length}`);
    }
    await sleep(800);
  }
})();
