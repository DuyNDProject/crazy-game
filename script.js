const barIcon = document.getElementById('barIcon')
const sideText = document.querySelectorAll('.sideText')
const signupBtn = document.getElementById('signupBtn')
const loginBtn = document.getElementById('loginBtn')
const loginHtml = document.getElementById('loginHtml')
const signupHtml = document.getElementById('signupHtml')
const loginUsername = document.getElementById('loginUsername')
const signupUsername = document.getElementById('signupUsername')
const loginPassword = document.getElementById('loginPassword')
const signupPassword = document.getElementById('signupPassword')
const postLogin = document.getElementById('postLogin')
const postSignup = document.getElementById('postSignup')
const loginText = document.getElementById('loginText')
const loginUser = document.getElementById('loginUser')
const gameRead = document.getElementById('gameRead')
const gameMana = document.getElementById('gameMana')
const addGame = document.getElementById('addGame')
const readData = document.querySelector('.readData')
const createData = document.querySelector('.createData')
const updateData = document.querySelector('.updateData')
const userAction = document.getElementById('userAction')
const gameName = document.getElementById('gameName')
const gameDescription = document.getElementById('gameDescription')
const gameFolder = document.getElementById('gameFolder')
const gameAvatar = document.getElementById('gameAvatar')
const gameActive = document.getElementById('gameActive')
const btnAddGame = document.getElementById('btnAddGame')
const btnEditGame = document.getElementById('btnEditGame')
const gameTable = document.getElementById('gameTable')
const cateTable = document.getElementById('cateTable')
const addCate = document.getElementById('addCate')
const cateRead = document.getElementById('cateRead')
const cateMana = document.getElementById('cateMana')
const btnAddCate = document.getElementById('btnAddCate')
const btnEditCate = document.getElementById('btnEditCate')
const cateName = document.getElementById('cateName')
const cateDescription = document.getElementById('cateDescription')
const cateIcon = document.getElementById('cateIcon')
const formCate = document.getElementById('formCate')
const params = new URLSearchParams(window.location.search)
const dataId = params.get('id')
const formGame = document.getElementById('formGame')
const gameSection = document.getElementById('gameSection')
const gameFrame = document.getElementById('gameFrame')
const sideGame = document.getElementById('sideGame')
const sideGameContainer = document.getElementById('sideGameContainer')
const titleGame = document.getElementById('titleGame')
const descGame = document.getElementById('descGame')
const searchInput = document.getElementById('searchBtn');
const sectionTitle = document.getElementById('sectionTitle')

const API_BASE = "http://127.0.0.1:8080"

if (barIcon) {
    barIcon.addEventListener('click', function () {
        document.querySelector('aside').classList.toggle('hidden')
    })
}

// login, signup
if (signupBtn) {
    signupBtn.addEventListener('click', function () {
        loginHtml.classList.add('hidden')
        signupHtml.classList.add('visible')
    })
}

if (loginBtn) {
    loginBtn.addEventListener('click', function () {
        loginHtml.classList.remove('hidden')
        signupHtml.classList.remove('visible')
    })
}

if (postSignup) {
    postSignup.addEventListener('click', function (e) {
        e.preventDefault()

        fetch(`${API_BASE}/user`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: signupUsername.value,
                password: signupPassword.value
            })
        })

        window.location.href = 'index.html'
    })
}

if (postLogin) {
    postLogin.addEventListener('click', function () {
        fetch(`${API_BASE}/user/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({
                username: loginUsername.value,
                password: loginPassword.value
            })
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Login failed')
                }
                return response.json()
            })
            .then(data => {
                console.log('Login success:', data)
                window.location.href = 'index.html'
            })
            .catch(error => {
                console.error(error)
            })
    })
}

document.addEventListener('DOMContentLoaded', function () {
    fetch(`${API_BASE}/user/session`, {
        method: 'GET',
        credentials: 'include'
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Not logged in')
            }
            return response.json()
        })
        .then(user => {
            loginText.textContent = user.username
            loginText.href = '#'

            loginUser.addEventListener('click', function () {
                userAction.classList.toggle('visible')
            })
        }).catch(() => {
            console.log('User not logged in')
        })
})

function logout() {
    fetch(`${API_BASE}/user/logout`, {
        method: 'POST',
        credentials: 'include'
    }).then(() => {
        window.location.href = 'index.html'
    })
}

// game list
if (gameTable) {
    fetch(`${API_BASE}/game`)
        .then(res => res.json())
        .then(data => {
            data.forEach(game => {
                const row = document.createElement('tr')

                row.innerHTML = `
                <td>${game.gameName}</td>
                <td>${game.gameDescription}</td>
                <td><img src="${game.gameAvatar}" alt="error image" width="35px" height="35px"></td>
                <td>${game.gameActive}</td>
                <td>
                    <a href="game.html?id=${game.gameId}">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </a>
                    <i class="fa-solid fa-delete-left" onclick="deleteGame(${game.gameId})"></i>
                </td>
            `

                gameTable.appendChild(row)
            })
        })
        .catch(error => {
            console.error(error)
        })
}

// search game theo name
function renderGameList(games) {
    gameSection.innerHTML = '';

    if (!games || games.length === 0) {
        gameSection.innerHTML = '<p>No games found</p>';
        return;
    }

    games.forEach(game => {
        const div = document.createElement('div');
        div.className = 'imageGame';

        div.innerHTML = `
            <img src="${game.gameAvatar}" alt="${game.gameName}" 
                 onerror="this.src='https://placehold.co/175x175'">
            <h4>${game.gameName}</h4>
        `;

        div.onclick = () => {
            if (sectionTitle) {
                sectionTitle.classList.add('hidden');
            }

            gameSection.classList.add('hidden');
            gameFrame.style.display = 'block';
            gameFrame.src = `${API_BASE}/${game.gameFolder}`;
        };

        gameSection.appendChild(div);
    });
}

// debounce để không spam API
function debounce(func, delay) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}

if (searchInput) {
    const handleSearch = debounce(function () {
        const keyword = searchInput.value.trim();

        // nếu xoá hết chữ → load lại tất cả game
        if (keyword === '') {
            fetch(`${API_BASE}/game`)
                .then(res => res.json())
                .then(games => {
                    gameFrame.style.display = 'none';
                    gameSection.classList.remove('hidden');
                    renderGameList(games);
                });
        } else {
            fetch(`${API_BASE}/game/search?keyword=${encodeURIComponent(keyword)}`)
                .then(res => res.json())
                .then(games => {
                    gameFrame.style.display = 'none';
                    gameSection.classList.remove('hidden');
                    renderGameList(games);
                })
                .catch(err => console.error(err));
        }
    }, 400);

    searchInput.addEventListener('input', handleSearch);
}

// load category trên index
document.addEventListener("DOMContentLoaded", function () {
    if (!sideGameContainer) return

    fetch(`${API_BASE}/category`)
        .then(res => res.json())
        .then(categories => {

            sideGameContainer.innerHTML = ""

            categories.forEach(category => {

                const wrapper = document.createElement("div")
                wrapper.className = "sideItem"

                const icon = document.createElement("img")
                icon.src = category.categoryIcon
                icon.className = "iconBar"
                icon.onerror = function () {
                    this.onerror = null
                    this.src = "https://imgs.crazygames.com/icon/mono-sidebar-icons-2/Controller.svg"
                }

                const a = document.createElement("a")
                a.href = ""
                a.className = "sideText"
                a.textContent = category.categoryName

                a.onclick = function (e) {
                    e.preventDefault()

                    titleGame.textContent = category.categoryName
                    descGame.textContent = category.categoryDescription

                    gameSection.innerHTML = ""

                    if (!category.games || category.games.length === 0) {
                        gameSection.innerHTML = "<p>No games in this category</p>"
                        return
                    }

                    category.games.forEach(game => {
                        const div = document.createElement("div")
                        div.className = "imageGame"

                        div.innerHTML = `
                            <img src="${game.gameAvatar}" onerror="this.src='https://placehold.co/175x175'">
                            <h4>${game.gameName}</h4>
                        `

                        div.onclick = () => {
                            gameFrame.style.display = "block"
                            gameFrame.src = `${API_BASE}/${game.gameFolder}`
                            gameSection.classList.add("hidden")
                        }

                        gameSection.appendChild(div)
                    })
                }

                wrapper.appendChild(icon)
                wrapper.appendChild(a)

                sideGameContainer.appendChild(wrapper)
            })

        })
        .catch(err => console.error(err))
})

function loadCategories(selectedIds = []) {
    fetch(`${API_BASE}/category`)
        .then(res => res.json())
        .then(categories => {
            const categoryList = document.getElementById('categoryList')
            categoryList.innerHTML = ''

            categories.forEach(cat => {
                const checked = selectedIds.includes(cat.categoryId)

                categoryList.innerHTML += `
                    <label>
                        <div class="cateData">
                            <p>${cat.categoryName}</p>
                            <input type="checkbox" class="categoryCheckbox" value="${cat.categoryId}" ${checked ? 'checked' : ''}>
                        </div>
                    </label>
                `
            })
        })
}

function getSelectedCategoryIds() {
    return Array.from(document.querySelectorAll('.categoryCheckbox:checked'))
        .map(cb => Number(cb.value))
}

if (addGame) {
    addGame.addEventListener('click', () => {
        gameRead.classList.add('hidden')
        gameMana.classList.add('visible')
        updateData.classList.add('hidden')
        btnEditGame.classList.add('hidden')
        loadCategories()
    })
}

if (btnAddGame) {
    btnAddGame.addEventListener('click', function (e) {
        e.preventDefault()

        const formData = new FormData()

        formData.append('game', new Blob([JSON.stringify({
            gameName: gameName.value,
            gameDescription: gameDescription.value,
            gameAvatar: gameAvatar.value,
            gameActive: gameActive.value,
            categoryIdSelect: getSelectedCategoryIds()
        })], { type: 'application/json' })
        )

        formData.append('file', gameFolder.files[0])

        fetch(`${API_BASE}/game`, {
            method: 'POST',
            body: formData,
            credentials: 'include'
        })

        location.reload()
    })
}

if (dataId && document.getElementById('gameName')) {
    readData.classList.add('hidden')
    gameMana.classList.add('visible')
    createData.classList.add('hidden')
    btnAddGame.classList.add('hidden')

    fetch(`${API_BASE}/game/${dataId}`)
        .then(res => res.json())
        .then(game => {
            gameName.value = game.gameName
            gameDescription.value = game.gameDescription
            const folderInfo = document.getElementById('currentFolder')
            if (folderInfo) {
                folderInfo.innerText = `${game.gameFolder}`
            }
            gameAvatar.value = game.gameAvatar
            gameActive.value = game.gameActive

            // lấy categoryId từ game
            const selectedCategoryIds = game.categories
                ? game.categories.map(c => c.categoryId)
                : []

            loadCategories(selectedCategoryIds)
        })
        .catch(error => console.error(error))
}

if (formGame && dataId) {
    btnEditGame.addEventListener('click', function (e) {
        e.preventDefault()

        const formData = new FormData()

        formData.append('game', new Blob([JSON.stringify({
            gameName: gameName.value,
            gameDescription: gameDescription.value,
            gameAvatar: gameAvatar.value,
            gameActive: gameActive.value,
            categoryIdSelect: getSelectedCategoryIds()
        })], { type: 'application/json' })
        )

        if (gameFolder.files.length > 0) {
            formData.append('file', gameFolder.files[0])
        }

        fetch(`${API_BASE}/game/${dataId}`, {
            method: 'PUT',
            body: formData,
            credentials: 'include'
        })
            .then(() => window.location.href = 'game.html')
    })
}

function deleteGame(gameId) {
    if (!confirm('Delete this game?')) return

    fetch(`${API_BASE}/game/${gameId}`, {
        method: 'DELETE'
    })
        .then(() => location.reload())
}

// iframe
document.addEventListener('DOMContentLoaded', () => {
    if (gameSection) {
        fetch(`${API_BASE}/game`)
            .then(res => res.json())
            .then(games => {
                gameSection.innerHTML = ''

                games.forEach(game => {
                    const div = document.createElement('div')
                    div.className = 'imageGame'

                    div.innerHTML = `
                        <img src="${game.gameAvatar}" alt="${game.gameName}" onerror="this.src='https://placehold.co/175x175'">
                        <h4>${game.gameName}</h4>
                    `

                    div.onclick = () => {
                        window.location.href = `game-detail.html?id=${game.gameId}`
                    }

                    gameSection.appendChild(div)
                })
            })
            .catch(error => console.error(error))
    }
})

// category list
if (cateTable) {
    fetch(`${API_BASE}/category`)
        .then(res => res.json())
        .then(data => {
            data.forEach(cate => {
                const row = document.createElement('tr')

                row.innerHTML = `
                <td>${cate.categoryName}</td>
                <td>${cate.categoryDescription}</td>
                <td>${cate.categoryIcon}</td>
                <td>
                    <a href="category.html?id=${cate.categoryId}">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </a>
                    <i class="fa-solid fa-delete-left" onclick="deleteCate(${cate.categoryId})"></i>
                </td>
            `

                cateTable.appendChild(row)
            })
        })
        .catch(error => {
            console.error(error)
        })
}

if (addCate) {
    addCate.addEventListener('click', () => {
        cateRead.classList.add('hidden')
        cateMana.classList.add('visible')
        updateData.classList.add('hidden')
        btnEditCate.classList.add('hidden')
    })
}

if (btnAddCate) {
    btnAddCate.addEventListener('click', function (e) {
        e.preventDefault()

        fetch(`${API_BASE}/category`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                categoryName: cateName.value,
                categoryDescription: cateDescription.value,
                categoryIcon: cateIcon.value
            })
        })

        location.reload()
    })
}

if (dataId && document.getElementById('cateName')) {
    readData.classList.add('hidden')
    cateMana.classList.add('visible')
    createData.classList.add('hidden')
    btnAddCate.classList.add('hidden')

    fetch(`${API_BASE}/category/${dataId}`)
        .then(res => res.json())
        .then(cate => {
            cateName.value = cate.categoryName,
                cateDescription.value = cate.categoryDescription,
                cateIcon.value = cate.categoryIcon
        })
        .catch(error => console.error(error))
}

if (formCate && dataId) {
    btnEditCate.addEventListener('click', function (e) {
        e.preventDefault()

        fetch(`${API_BASE}/category/${dataId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                categoryName: cateName.value,
                categoryDescription: cateDescription.value,
                categoryIcon: cateIcon.value
            })
        })
            .then(res => {
                if (!res.ok) throw new Error('Update failed')
                return res.json()
            })
            .then(() => {
                window.location.href = 'category.html'
            })
            .catch(error => console.error(error))
    })
}

function deleteCate(categoryId) {
    if (!confirm('Delete this category?')) return

    fetch(`${API_BASE}/category/${categoryId}`, {
        method: 'DELETE'
    })
        .then(() => location.reload())
}

// ================================
// GAME DETAIL PAGE LOGIC
// ================================

const detailAvatar = document.getElementById("detailAvatar")
const detailName = document.getElementById("detailName")
const detailDescription = document.getElementById("detailDescription")
const detailPlayCount = document.getElementById("detailPlayCount")

const likeBtn = document.getElementById("likeBtn")
const dislikeBtn = document.getElementById("dislikeBtn")
const likeCount = document.getElementById("likeCount")
const dislikeCount = document.getElementById("dislikeCount")

const playBtn = document.getElementById("playBtn")
const gameInfo = document.getElementById("gameInfo")

let currentReaction = 0
let currentGameDetail = null
let currentUserDetail = null

// chỉ chạy khi có gameId và đang ở trang detail
if (dataId && detailName) {

    function checkLoginDetail() {
        return fetch(`${API_BASE}/user/session`, {
            credentials: "include"
        })
            .then(res => {
                if (!res.ok) throw new Error()
                return res.json()
            })
            .then(user => {
                currentUserDetail = user
            })
            .catch(() => {
                currentUserDetail = null
            })
    }

    function loadGameDetail() {
        fetch(`${API_BASE}/game/${dataId}`)
            .then(res => res.json())
            .then(game => {
                currentGameDetail = game

                detailAvatar.src = game.gameAvatar
                detailAvatar.onerror = () => {
                    detailAvatar.onerror = null;
                    detailAvatar.src = "https://placehold.co/175x175";
                };

                detailName.textContent = game.gameName
                detailDescription.textContent = game.gameDescription
                detailPlayCount.textContent = game.playCount || 0
            })
    }

    function loadReactionCount() {
        fetch(`${API_BASE}/game/${dataId}/reaction-count`)
            .then(res => res.json())
            .then(data => {
                likeCount.textContent = data.like
                dislikeCount.textContent = data.dislike
            })
    }

    function loadUserReaction() {
        if (!currentUserDetail) return

        fetch(`${API_BASE}/game/${dataId}/user-reaction`, {
            credentials: "include"
        })
            .then(res => res.json())
            .then(data => {
                currentReaction = data.reaction || 0
                updateReactionUI()
            })
    }

    function updateReactionUI() {
        likeBtn.classList.remove("active-like")
        dislikeBtn.classList.remove("active-dislike")

        if (currentReaction === 1) {
            likeBtn.classList.add("active-like")
        }
        if (currentReaction === -1) {
            dislikeBtn.classList.add("active-dislike")
        }
    }

    function react(value) {
        if (!currentUserDetail) {
            alert("Please login to react!")
            return
        }

        fetch(`${API_BASE}/game/${dataId}/react?reaction=${value}`, {
            method: "POST",
            credentials: "include"
        })
            .then(res => {
                if (!res.ok) {
                    throw new Error("React failed")
                }
                return res.text()
            })
            .then(() => {
                currentReaction = value
                updateReactionUI()
                loadReactionCount()
            })
            .catch(err => {
                console.error(err)
                alert("You must login to react!")
            })
    }

    function playGameDetail() {
        fetch(`${API_BASE}/game/${dataId}/play`, {
            method: "POST"
        })

        detailPlayCount.textContent =
            parseInt(detailPlayCount.textContent) + 1

        gameInfo.style.display = "none"
        gameFrame.style.display = "block"
        gameFrame.src = `${API_BASE}/${currentGameDetail.gameFolder}`
    }

    // events
    likeBtn.addEventListener("click", () => react(1))
    dislikeBtn.addEventListener("click", () => react(-1))
    playBtn.addEventListener("click", playGameDetail)

    // init
    document.addEventListener("DOMContentLoaded", async () => {
        await checkLoginDetail()
        loadGameDetail()
        loadReactionCount()
        loadUserReaction()
    })
}

const commentList = document.getElementById("commentList")
const commentInput = document.getElementById("commentInput")
const postCommentBtn = document.getElementById("postCommentBtn")

function loadComments() {
    fetch(`${API_BASE}/game/${dataId}/comment`)
        .then(res => res.json())
        .then(comments => {
            commentList.innerHTML = ""

            comments.forEach(c => {

                const div = document.createElement("div")
                div.className = "comment-item"
                div.dataset.id = c.commentId

                let actionButtons = ""

                if (currentUserDetail &&
                    c.user.userId === currentUserDetail.userId) {

                    actionButtons = `
                        <button class="edit-btn">Edit</button>
                        <button class="delete-btn">Delete</button>
                    `
                }

                div.innerHTML = `
                    <p class="comment-author"><strong>${c.user.username}</strong></p>
                    <p class="comment-content">${c.content}</p>
                    <div class="comment-actions">
                        ${actionButtons}
                    </div>
                `

                // delete event
                const deleteBtn = div.querySelector(".delete-btn")
                if (deleteBtn) {
                    deleteBtn.addEventListener("click", () => {
                        deleteComment(c.commentId)
                    })
                }

                // edit event
                const editBtn = div.querySelector(".edit-btn")
                if (editBtn) {
                    editBtn.addEventListener("click", () => {
                        enableInlineEdit(div, c)
                    })
                }

                commentList.appendChild(div)
            })
        })
}

function enableInlineEdit(commentDiv, commentData) {

    const contentP = commentDiv.querySelector(".comment-content")
    const actionsDiv = commentDiv.querySelector(".comment-actions")

    const oldContent = commentData.content

    // tạo textarea
    const textarea = document.createElement("textarea")
    textarea.className = "edit-textarea"
    textarea.value = oldContent

    // tạo nút save
    const saveBtn = document.createElement("button")
    saveBtn.textContent = "Save"
    saveBtn.className = "save-btn"
    saveBtn.style.backgroundColor = "blue"

    // tạo nút cancel
    const cancelBtn = document.createElement("button")
    cancelBtn.textContent = "Cancel"
    cancelBtn.className = "cancel-btn"
    cancelBtn.style.color = "black"

    // thay nội dung
    contentP.replaceWith(textarea)

    actionsDiv.innerHTML = ""
    actionsDiv.appendChild(saveBtn)
    actionsDiv.appendChild(cancelBtn)

    // save event
    saveBtn.addEventListener("click", () => {

        fetch(`${API_BASE}/game/${dataId}/comment/${commentData.commentId}`, {
            method: "PUT",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                content: textarea.value
            })
        })
            .then(() => loadComments())
    })

    // cancel event
    cancelBtn.addEventListener("click", () => {
        loadComments()
    })
}

postCommentBtn.addEventListener("click", () => {

    if (!currentUserDetail) {
        alert("Please login to comment!")
        return
    }

    fetch(`${API_BASE}/game/${dataId}/comment`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            content: commentInput.value
        })
    })
        .then(res => {
            if (!res.ok) throw new Error()
            return res.json()
        })
        .then(() => {
            commentInput.value = ""
            loadComments()
        })
})

function editComment(commentId, oldContent) {

    const newContent = prompt("Edit your comment:", oldContent)
    if (!newContent) return

    fetch(`${API_BASE}/game/${dataId}/comment/${commentId}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            content: newContent
        })
    })
        .then(() => loadComments())
}

function deleteComment(commentId) {

    if (!confirm("Delete this comment?")) return

    fetch(`${API_BASE}/game/${dataId}/comment/${commentId}`, {
        method: "DELETE",
        credentials: "include"
    })
        .then(() => loadComments())
}

document.addEventListener("DOMContentLoaded", async () => {
    await checkLoginDetail()
    loadGameDetail()
    loadReactionCount()
    loadUserReaction()
    loadComments()
})