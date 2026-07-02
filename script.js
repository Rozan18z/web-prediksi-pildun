document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("premiumForm");
    const leaderboardBody = document.getElementById("leaderboardBody");
    const resetBtn = document.getElementById("resetBtn");

    const worldCupTeams = [
        "Amerika Serikat (Host)", "Kanada (Host)", "Meksiko (Host)", 
        "Aljazair", "Arab Saudi", "Argentina", "Australia", "Austria", 
        "Belanda", "Belgia", "Brasil", "Denmark", "Ekuador", "Inggris", 
        "Iran", "Irak", "Italia", "Jepang", "Jerman", "Kamerun", 
        "Kolombia", "Korea Selatan", "Kosta Rika", "Kroasia", "Mali", 
        "Maroko", "Mesir", "Nigeria", "Panama", "Pantai Gading", "Prancis", 
        "Peru", "Polandia", "Portugal", "Qatar", "Selandia Baru", "Senegal", 
        "Serbia", "Spanyol", "Afrika Selatan", "Swedia", "Swiss", "Ukraina", 
        "Uruguay", "Uzbekistan", "Venezuela"
    ];

    const populateTeams = () => {
        const team1 = document.getElementById("team1Select");
        const team2 = document.getElementById("team2Select");
        const champion = document.getElementById("worldChampion");
        if(team1 && team2 && champion) {
            worldCupTeams.forEach(team => {
                team1.add(new Option(team, team));
                team2.add(new Option(team, team));
                champion.add(new Option(team, team));
            });
        }
    };
    
    populateTeams();

    const loadPredictions = () => {
        // Mengambil data dari localStorage, jika kosong maka menjadi array kosong
        let predictions = JSON.parse(localStorage.getItem("pro_predictions")) || [];
        
        if (leaderboardBody) {
            leaderboardBody.innerHTML = "";
            
            // Jika tidak ada data, tampilkan pesan kosong
            if (predictions.length === 0) {
                leaderboardBody.innerHTML = `<tr><td colspan="4" class="text-center text-muted">Belum ada data prediksi.</td></tr>`;
            } else {
                predictions.forEach(item => {
                    const row = document.createElement("tr");
                    const avatarHTML = item.avatar 
                        ? `<img src="${item.avatar}" class="avatar-img me-2 align-middle" alt="Profile">`
                        : `<i class="fa-regular fa-user text-secondary me-2 fs-5 align-middle"></i>`;

                    row.innerHTML = `
                        <td class="fw-bold text-light border-0 align-middle">
                            <div class="d-flex align-items-center">${avatarHTML}<span>${item.name}</span></div>
                        </td>
                        <td class="border-0 align-middle"><span class="badge bg-dark border border-secondary fw-normal px-2 py-1">${item.match}</span></td>
                        <td class="text-center border-0 align-middle">
                            <span class="text-bright-yellow fw-bold fs-6">${item.score1}</span> 
                            <span class="text-crimson mx-1">-</span> 
                            <span class="text-bright-yellow fw-bold fs-6">${item.score2}</span>
                        </td>
                        <td class="fw-semibold text-light border-0 align-middle"><i class="fa-solid fa-trophy text-crimson me-2"></i>${item.champion}</td>
                    `;
                    leaderboardBody.appendChild(row);
                });
            }
        }
    };

    // Fungsionalitas Reset Manual
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            if (confirm("Yakin ingin menghapus semua data prediksi?")) {
                localStorage.removeItem("pro_predictions"); // Menghapus data dari penyimpanan browser
                location.reload(); // Memuat ulang halaman untuk membersihkan tampilan
            }
        });
    }

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("userName").value.trim();
            const team1 = document.getElementById("team1Select").value;
            const team2 = document.getElementById("team2Select").value;
            
            if(team1 === team2) {
                alert("Tim Kandang dan Tim Tandang tidak boleh negara yang sama!");
                return;
            }
            
            const match = `${team1} vs ${team2}`;
            const score1 = document.getElementById("score1").value;
            const score2 = document.getElementById("score2").value;
            const champion = document.getElementById("worldChampion").value;
            const avatarInput = document.getElementById("userAvatar");

            const saveData = (avatarBase64) => {
                const newPrediction = { name, match, score1, score2, champion, avatar: avatarBase64 };
                const currentPredictions = JSON.parse(localStorage.getItem("pro_predictions")) || [];
                currentPredictions.unshift(newPrediction);
                localStorage.setItem("pro_predictions", JSON.stringify(currentPredictions));
                form.reset();
                loadPredictions();
            };

            if (avatarInput.files && avatarInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function(event) { saveData(event.target.result); };
                reader.readAsDataURL(avatarInput.files[0]);
            } else {
                saveData(""); 
            }
        });
    }

    loadPredictions();
});