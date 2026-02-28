const sekarang = new Date()
const btnTambah = document.getElementById("btnTambah")
const tbody = document.getElementById("tbody")
const body = document.getElementById("formModal")


const dataTask = [
    {
        id: Date.now(),
        description: "Menambahkan fitur add",
        status: "Done",
        createdAt: sekarang.toLocaleString("id-ID"),
        updatedAt: null
    }
]

// const judul = document.getElementById("judul")
// judul.innerText = dataTask[0].createdAt

// tampil data
dataTask.forEach((item, index) => {
    tbody.innerHTML += `
        <tr class="bg-white border-b">
            <td class="px-6 py-4 font-medium text-gray-900">
            ${index + 1}
            </td>
            <td class="px-6 py-4 font-medium text-gray-900">
            ${item.description}
            </td>
            <td class="px-6 py-4 font-medium text-gray-900">
            ${item.status}
            </td>
            <td class="px-6 py-4 font-medium text-gray-900">
            ${item.createdAt}
            </td>
            </td>
            <td class="px-6 py-4 font-medium text-gray-900">
            ${item.updatedAt}
            </td>
            <td class="px-6 py-4">
            <button data-modal-target="delete-modal" data-modal-toggle="delete-modal"
              class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
              Delete
            </button>
          </td>
        </tr>`
})

btnTambah.addEventListener("click", function(){
    body.innerHTML += `
    
    `
    
})

