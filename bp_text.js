/* bp_text.js — BP_INDEX と同じ順番で、題名・分野・説明を検索対象にする */
window.BP_TEXT=(window.BP_INDEX||[]).map(function(row){return [row[1],row[2],row[3]].join(" ")});
