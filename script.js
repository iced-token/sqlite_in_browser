
window.onbeforeunload = function (event) {
    return confirm("Aniq refresh qilmoqchi boldizmi?");
};

config = {
    locateFile: filename => `./sqlite/${filename}`
}
let db;
initSqlJs(config).then(function (SQL) {
    db = new SQL.Database();
});

let queries = ''

function runScript(script) {
    try {
        script += ';\n'

        const stmt = db.prepare(script);

        let head_content = '';
        let body_content = '';

        let firstTime = true
        while (stmt.step()) {
            const row = stmt.getAsObject();

            if (firstTime) {
                head_content += '<tr>'
                for (key of Object.keys(row)) {
                    head_content += `<th>${key}</th>`
                }
                head_content += '</tr>'
                head.innerHTML = head_content
                firstTime = false
            }

            body_content += '<tr>'
            for (val of Object.values(row)) {
                body_content += `<td>${val}</td>`
            }
            body_content += '</tr>'

        }

        alert('success')

        queries += script

        script_input.value = ''
        script_input.focus()

        output.innerHTML = body_content
    } catch (e) {
        alert(e.message)
    }
}

function copyQueries() {
    navigator.clipboard.writeText(queries)
}

function save(name) {
    localStorage.setItem(name, queries)
}

function load(name) {
    try {
        if(name === 'default') {
            fetch('sqlite/default.sql')
                .then(res => res.text())
                .then(text => {
                    db.run(text)
                    queries += text
                })
            return
        }
        if(!localStorage.getItem(name)) {
            alert('mashu save websayt ichida yok')
            return
        }
        queries += localStorage.getItem(name)
        db.run(queries)
    } catch(e) {
        alert(e.message)
    }
}