(() => {
  const panel = document.querySelector('#examples');
  const launch = document.querySelector('.try');
  const demos = {
    pipeline: {
      title: 'What if only part of the data arrives?',
      story: 'On a WFP pipeline, Airflow could report success even when the database was missing rows. I changed the job to stop on an incomplete write. Move the slider to compare the two outcomes.',
      url: 'work/aims-vam.html', link: 'Read about AIMS & VAM',
      controls: `
        <div class="file-label"><label for="written">Rows saved</label><output for="written"></output></div>
        <div class="records" aria-hidden="true"></div>
        <input type="range" min="0" max="12" value="8" id="written">
        <div class="comparison">
          <div>Before <strong>Success</strong></div>
          <div>With my check <strong aria-live="polite"></strong></div>
        </div>`,
      setup(box) {
        const input = box.querySelector('input');
        const records = box.querySelector('.records');
        const status = box.querySelector('.comparison div:last-child strong');
        for (let i=0; i<Number(input.max); i++) {
          records.append(document.createElement('span'));
        }
        function draw() {
          const saved = input.valueAsNumber;
          const missing = records.children.length - saved;
          [...records.children].forEach((row,i) => row.classList.toggle('missing', i >= saved));
          const value = saved + ' of ' + input.max;
          input.setAttribute('aria-valuetext', value);
          box.querySelector('output').value = value;
          status.classList.toggle('warning', !!missing);
          status.textContent = missing ? 'Stopped · ' + missing + ' missing' : 'Success';
        }
        input.oninput = draw;
        draw();
      }
    },
    survey: {
      title: 'Where did the answers go?',
      story: 'The district question needs districts.csv. A different file can be perfectly readable and still leave a survey blank. Try correcting the filename or editing the choices.',
      url: 'notes/survey-validation.html', link: 'Read the engineering note',
      controls: `
        <div class="file-label"><label for="file">Attached filename</label><button class="fix" type="button">Use districts.csv</button></div>
        <input type="text" spellcheck="false" id="file" value="regions.csv" maxlength="60" autocomplete="off">
        <label for="choices">File contents</label>
        <textarea id="choices" rows="4" spellcheck="false" maxlength="450">id,label
1,North
2,Central
3,South</textarea>
        <label for="district">Which district do you live in?</label>
        <select id="district" disabled></select>
        <div class="status" role="status"></div>`,
      setup(box) {
        const file = box.querySelector('#file');
        const choices = box.querySelector('textarea');
        const field = box.querySelector('select');
        const feedback = box.querySelector('.status');
        // Small teaching example: two plain fields per line, without CSV quoting.
        function parse() {
          if (file.value !== 'districts.csv') return 'The survey needs districts.csv.';
          const [head,...lines] = choices.value.trim().split(/\r?\n/);
          if (head !== 'id,label') return 'Use id,label as the first line.';
          if (!lines.length) return 'Add at least one choice.';
          const ids = new Set();
          const options = [];
          for (const [i,line] of lines.entries()) {
            const [id,label,extra] = line.split(',').map(part => part.trim());
            if (!id || !label || extra !== undefined || line.includes('"')) {
              return 'Row ' + (i+2) + ' needs an ID and a label, separated by one comma.';
            }
            if (ids.has(id)) return 'Row ' + (i+2) + ' repeats an ID.';
            ids.add(id);
            options.push(new Option(label,id));
          }
          return options;
        }
        function check() {
          const parsed = parse();
          const blocked = typeof parsed === 'string';
          const selected = field.value;
          field.disabled = blocked;
          field.replaceChildren(new Option(blocked ? 'No choices loaded' : 'Choose a district',''));
          if (!blocked) {
            field.append(...parsed);
            if (parsed.some(option => option.value === selected)) field.value = selected;
          }
          feedback.classList.toggle('warning', blocked);
          feedback.textContent = blocked ? 'Blocked. ' + parsed : 'Ready to publish. Try the dropdown.';
        }
        file.oninput = choices.oninput = check;
        box.querySelector('.fix').onclick = () => {
          file.value = 'districts.csv';
          check();
        };
        check();
      }
    },
    webhook: {
      title: 'What reaches a partner?',
      story: 'A verification result used to include raw ID images. I removed them from the webhook and built a preview so partners could see the fields they’d receive.',
      url: 'work/sasurf.html', link: 'Read about SASURF',
      controls: `
        <label for="decision">Verification result</label>
        <select id="decision"><option>Approved</option><option>Declined</option></select>
        <label class="before"><input type="checkbox"> Show previous payload</label>
        <pre aria-label="Example JSON payload"></pre>
        <div class="status" role="status"></div>`,
      setup(box) {
        const before = box.querySelector('input');
        const decision = box.querySelector('select');
        const note = box.querySelector('.status');
        function draw() {
          const event = {
            reference: 'demo-018',
            result: decision.value.toLowerCase(),
            id_image: '[sample image]'
          };
          const {reference, result} = event;
          const payload = before.checked ? event : {reference, result};
          box.querySelector('pre').textContent = JSON.stringify(payload,null,2);
          note.classList.toggle('warning', before.checked);
          note.textContent = before.checked ? 'The image would leave the system.' : 'Only the reference and result are shared.';
        }
        before.onchange = decision.onchange = draw;
        draw();
      }
    }
  };

  function render(container, key) {
    const demo = demos[key];
    // This template uses only fixed copy. Input values never become HTML.
    container.innerHTML = `
      <div class="explanation">
        <h2 id="problem">${demo.title}</h2>
        <p>${demo.story}</p>
        <a href="${demo.url}">${demo.link} →</a>
      </div>
      <div class="controls">${demo.controls}</div>
      <div class="fineprint">Simulation · Fictional data · Runs locally<button class="reset" type="button">Reset ↺</button></div>`;
    demo.setup(container.querySelector('.controls'));
    container.querySelector('.reset').onclick = () => {
      render(container, key);
      container.querySelector('.reset').focus({preventScroll:true});
    };
  }

  if (panel) {
    const switches = panel.querySelectorAll('[data-example]');
    function choose() {
      const hash = location.hash.slice(1);
      const key = Object.hasOwn(demos,hash) ? hash : 'pipeline';
      switches.forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.example === key)));
      render(panel.querySelector('.experiment'),key);
      if (hash === key && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({block:'start'});
    }
    switches.forEach(btn => btn.onclick = () => {
      if (btn.getAttribute('aria-pressed') === 'true') return;
      history.replaceState(null, '', '#' + btn.dataset.example);
      choose();
    });
    panel.hidden = false;
    window.addEventListener('hashchange',choose);
    choose();
  }

  if (launch && typeof window.HTMLDialogElement?.prototype.showModal === 'function') {
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-labelledby','problem');
    dialog.innerHTML = '<button type="button" class="dismiss" aria-label="Close example">×</button><div class="experiment"></div>';
    document.body.append(dialog);
    launch.setAttribute('aria-haspopup','dialog');
    launch.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      render(dialog.querySelector('.experiment'),'survey');
      dialog.showModal();
    };
    dialog.querySelector('.dismiss').onclick = () => dialog.close();
    dialog.onclick = event => {
      if (event.target === dialog) dialog.close();
    };
  }
})();
