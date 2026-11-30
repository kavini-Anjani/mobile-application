"use strict";

// Sound files
const okSound = new Audio("sound/ok.mp3");
const cancelSound = new Audio("sound/delete.mp3");
const buttonSound = new Audio("sound/save.mp3");

// OK sound
function playOkSound() {
  okSound.currentTime = 0;
  okSound.play().catch(function (error) {
    console.log(error);
  });
}

// Cancel sound
function playCancelSound() {
  cancelSound.currentTime = 0;
  cancelSound.play().catch(function (error) {
    console.log(error);
  });
}

// Button sound
function playButtonSound() {
  buttonSound.currentTime = 0;
  buttonSound.play().catch(function (error) {
    console.log(error);
  });
}

window.addEventListener(
  "DOMContentLoaded",
  function () {
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません");
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      delLocalStorage();
      allClearLocalStorage();
      selectTable();
      trashDelete();

      // Button sounds
      document
        .getElementById("save")
        .addEventListener("click", playButtonSound);

      document
        .getElementById("select")
        .addEventListener("click", playButtonSound);

      document.getElementById("del").addEventListener("click", playButtonSound);

      document
        .getElementById("allClear")
        .addEventListener("click", playButtonSound);

      // SweetAlert OK and Cancel sounds
      document.addEventListener("click", function (e) {
        if (e.target.closest(".swal2-confirm")) {
          playOkSound();
        }

        if (e.target.closest(".swal2-cancel")) {
          playCancelSound();
        }
      });
    }
  },
  false
);

// Save
function saveLocalStorage() {
  const save = document.getElementById("save");

  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      if (key == "" || value == "") {
        Swal.fire({
          title: "Memo app",
          html: "Key、Memoはいずれも必須です。",
          type: "error",
          allowOutsideClick: false,
        });

        return;
      } else {
        let w_msg =
          "LocalStorageに\n「" +
          key +
          " " +
          value +
          "」\nを保存（save）しますか？";

        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            localStorage.setItem(key, value);
            viewStorage();

            let w_msg =
              "LocalStorageに" +
              key +
              " " +
              value +
              "を保存（ほぞん）しました。";

            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}

// Delete
function delLocalStorage() {
  const del = document.getElementById("del");

  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");

      let w_cnt = 0;
      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        let w_msg =
          "LocalStorageから選択されている" +
          w_cnt +
          "件を削除（delete）しますか？";

        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value) {
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }

            viewStorage();

            let w_msg =
              "LocalStorageから" + w_cnt + "件を削除（delete）しました。";

            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}

// Trash icon delete
function trashDelete() {
  const table1 = document.getElementById("table1");

  table1.addEventListener(
    "click",
    function (e) {
      if (e.target.classList.contains("trash")) {
        playCancelSound();
        const tr = e.target.closest("tr");

        const key = tr.cells[1].textContent;
        const value = tr.cells[2].textContent;

        Swal.fire({
          title: "Memo app",
          html:
            "LocalStorageから<br>「" +
            key +
            " " +
            value +
            "」<br>を削除（delete）しますか？",
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            localStorage.removeItem(key);

            viewStorage();

            Swal.fire({
              title: "Memo app",
              html:
                "LocalStorageから<br>「" +
                key +
                " " +
                value +
                "」<br>を削除（delete）しました。",
              type: "success",
              allowOutsideClick: false,
            });
          }
        });
      }
    },
    false
  );
}

// All Clear
function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");

  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      let w_msg =
        "LocalStorageのデータをすべて削除（all clear）します。<br>よろしいですか？";

      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value) {
          localStorage.clear();
          viewStorage();

          let w_msg = "LocalStorageのデータをすべて削除（all clear）しました。";

          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });

          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}

// Select
function selectTable() {
  const select = document.getElementById("select");

  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      selectCheckBox("select");
    },
    false
  );
}

// Select CheckBox
function selectCheckBox(mode) {
  let w_cnt = 0;

  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");

  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;

        w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
      }

      w_cnt++;
    }
  }

  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;

  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      Swal.fire({
        title: "Memo app",
        html: "１つ選択（select）してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }

  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      Swal.fire({
        title: "Memo app",
        html: "１つ以上選択（select）してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
}

// View Storage
function viewStorage() {
  const list = document.getElementById("list");

  while (list.rows[0]) {
    list.deleteRow(0);
  }

  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");

    list.appendChild(tr);

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    td1.innerHTML = "<input name='chkbox1' type='checkbox'>";

    td2.innerHTML = w_key;

    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = "<img src='img/trash1_icon.png' class='trash'>";
  }

  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });

  $("#table1").trigger("update");
}
