//todoses laden
function ladenAusLocalStorage() {
    let todos = localStorage.getItem('todos');
    if (todos === null) {
        return [];
    }
    return JSON.parse(todos);
}
//speichernn
function speichernImLocalStorage(todos) {
    localStorage.setItem('todos', JSON.stringify(todos));
}


function berechnePrivorityText(wichtig, dringend) {
    if (wichtig && dringend) {
        return "Sofort erledigen";
    } else if (wichtig && !dringend) {
        return "Einplanen und Wohlfühlen";
    } else if (!wichtig && dringend) {
        return "Gib es ab";
    } else {
        return "Weg damit";
    }
}

function berechnePrivorityStufe(wichtig, dringend) {
    if (wichtig && dringend) {
        return "hoch";
    } else if (wichtig && !dringend) {
        return "mittel";
    } else if (!wichtig && dringend) {
        return "mittel";
    } else {
        return "niedrig";
    }
}

//todo anzeigen
function zeigeAlleAnzeigen(todos, suchflter) {
    let todoListe = document.getElementById('todoListe');
    todoListe.innerHTML = '';
    
    let angezeigteTodos = 0;
    
    for (let i = 0; i < todos.length; i++) {
        let todo = todos[i];
        let titel = todo.titel.toLowerCase();
        let beschreibung = todo.beschreibung.toLowerCase();
        
        if (titel.includes(suchflter) || beschreibung.includes(suchflter)) {
            angezeigteTodos++;
            
            let priorityText = berechnePrivorityText(todo.wichtig, todo.dringend);
            let priorityStufe = berechnePrivorityStufe(todo.wichtig, todo.dringend);
            
            let todoDiv = document.createElement('div');
            todoDiv.className = 'todoElement';
            
            let ereignisText = todo.ereignis ? 'Event' : 'Task';
            
            let html = '<div class="todoTitel">' + todo.titel + '</div>';
            html += '<div class="todoPriority ' + priorityStufe + '">' + priorityText + '</div>';
            html += '<div class="todoInfo"><strong>Typ:</strong> ' + ereignisText + '</div>';
            
            if (todo.autor) {
                html += '<div class="todoInfo"><strong>Autor:</strong> ' + todo.autor + '</div>';
            }
            
            html += '<div class="todoInfo"><strong>Kategorie:</strong> ' + todo.kategorie + '</div>';
            
            if (todo.beschreibung) {
                html += '<div class="todoBeschreibung">' + todo.beschreibung + '</div>';
            }
            
            if (todo.startdatum) {
                html += '<div class="todoInfo"><strong>Start:</strong> ' + todo.startdatum + '</div>';
            }
            
            if (todo.enddatum) {
                html += '<div class="todoInfo"><strong>Ende:</strong> ' + todo.enddatum + '</div>';
            }
            html += '<div class="todoFortschritt"><strong>Fortschritt:</strong>';
            html += '<div class="fortschrittBalken">';
            html += '<div class="fortschrittFill" style="width: ' + todo.fortschritt + '%">' + todo.fortschritt + '%</div>';
            html += '</div></div>';
            html += '<div class="todoButtons">';
            html += '<button class="btnLoeschen" onclick="loescheTodo(' + i + ')">Löschen</button>';
            html += '</div>';
            todoDiv.innerHTML = html;
            todoListe.appendChild(todoDiv);
        }
    }
    
    document.getElementById('todoAnzahl').textContent = angezeigteTodos;
    
    if (angezeigteTodos === 0) {
        let nachricht = document.createElement('div');
        nachricht.className = 'leereNachricht';
        nachricht.textContent = 'Keine TODOs gefunden';
        todoListe.appendChild(nachricht);
    }
}

//neue TODO hinzufgen
function hinzufuegenFormular(e) {
    e.preventDefault();
    let todos = ladenAusLocalStorage();
    let neuesTodo = {
        titel: document.getElementById('titel').value,
        ereignis: document.getElementById('ereignis').checked,
        beschreibung: document.getElementById('beschreibung').value,
        autor: document.getElementById('autor').value,
        kategorie: document.getElementById('kategorie').value,
        wichtig: document.getElementById('wichtig').checked,
        dringend: document.getElementById('dringend').checked,
        startdatum: document.getElementById('startdatum').value,
        enddatum: document.getElementById('enddatum').value,
        fortschritt: parseInt(document.getElementById('fortschritt').value),
        zeitstempel: new Date().getTime()
    };
    
    todos.push(neuesTodo);
    speichernImLocalStorage(todos);
    
    document.getElementById('todoFormular').reset();
    document.getElementById('fortschrittAnzeige').textContent = '0';
    
    let suchflter = document.getElementById('suchfeld').value.toLowerCase();
    zeigeAlleAnzeigen(todos, suchflter);
}

// TODO loscрen
function loescheTodo(index) {
    let todos = ladenAusLocalStorage();
    todos.splice(index, 1);
    speichernImLocalStorage(todos);
    
    let suchflter = document.getElementById('suchfeld').value.toLowerCase();
    zeigeAlleAnzeigen(todos, suchflter);
}


function filterSuche() {
    let suchflter = document.getElementById('suchfeld').value.toLowerCase();
    let todos = ladenAusLocalStorage();
    zeigeAlleAnzeigen(todos, suchflter);
}

function zeigeFortschritt() {
    let wert = document.getElementById('fortschritt').value;
    document.getElementById('fortschrittAnzeige').textContent = wert;
}

function initialisiereSeite() {
    let todos = ladenAusLocalStorage();
    zeigeAlleAnzeigen(todos, '');    




    

    document.getElementById('todoFormular').addEventListener('submit', hinzufuegenFormular);
    document.getElementById('suchfeld').addEventListener('input', filterSuche);
    document.getElementById('fortschritt').addEventListener('input', zeigeFortschritt);
}
document.addEventListener('DOMContentLoaded', initialisiereSeite);
