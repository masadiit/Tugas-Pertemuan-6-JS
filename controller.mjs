// controller.mjs - Sederhana dan Fokus

import users from "./data.mjs";

const index = () => {
    const outputDiv = document.getElementById('user-output');
    outputDiv.innerHTML = '<h2>Daftar Pengguna Aktif:</h2>';
    
    // Template tampilan yang sangat ringkas
    users.map((user, index) => {
        const userId = user.id || index + 100; // ID dibutuhkan untuk hapus spesifik
        
        outputDiv.innerHTML += `
            <div class="user-card-display">
                <div class="user-info">
                    <strong>${user.nama}</strong> (${user.umur} thn)
                    <span>${user.email}</span>
                </div>
                <button class="btn-hapus" data-id="${userId}">Hapus</button> 
            </div>
        `;
    });
};

const store = (user) => {
    const newId = users.length > 0 ? Math.max(...users.map(p => p.id || 0)) + 1 : 1;
    user.id = newId; 
    users.push(user);
    console.log(`[LOG]: ${user.nama} masuk (ID ${newId}).`);
    index();
};

const destroyById = (id) => {
    const initialLength = users.length;
    const newUserList = users.filter(user => user.id !== id);
    
    if (newUserList.length < initialLength) {
        users.length = 0; 
        users.push(...newUserList); 
        console.log(`[LOG]: Data ID ${id} dihapus.`);
    }
    index();
}

const destroyLast = () => {
    if (users.length > 0) {
        users.pop();
        console.log(`[LOG]: Data terakhir dihapus.`);
    }
    index();
};

export { index, store, destroyLast, destroyById };
