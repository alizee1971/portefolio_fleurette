/*Chéret-Guillet Alizée*/
function resultat()
{
    var k = document.getElementById("desc1").value;
    var l = document.getElementById("qty1").value;
    var n = document.getElementById("price1").value;
    var m = Number(k) * Number(l) * Number(n);
    document.getElementById("total1").value = m;
    
    var a = document.getElementById("desc2").value;
    var b = document.getElementById("qty2").value;
    var c = document.getElementById("price2").value;
    var d = Number(k) * Number(l) * Number(n);
    document.getElementById("total2").value = m;

    var z = document.getElementById("desc3").value;
    var e = document.getElementById("qty3").value;
    var r = document.getElementById("price3").value;
    var t = Number(k) * Number(l) * Number(n);
    document.getElementById("total3").value = m;

    var y = document.getElementById("desc4").value;
    var u = document.getElementById("qty4").value;
    var i = document.getElementById("price4").value;
    var o = Number(k) * Number(l) * Number(n);
    document.getElementById("total4").value = m;

    var p = document.getElementById("t9").value;
    var q = document.getElementById("t6").value;
    var s = document.getElementById("t3").value;
    var f = Number(g) + Number(h) + Number(i);
    document.getElementById("t10").value = j;
}

function reinitialiser()
{
    document.getElementById("t1").value = "";
    document.getElementById("t2").value = "";
    document.getElementById("t3").value = "";
    document.getElementById("t4").value = "";
    document.getElementById("t5").value = "";
    document.getElementById("t6").value = "";
    document.getElementById("t7").value = "";
    document.getElementById("t8").value = "";
    document.getElementById("t9").value = "";
    document.getElementById("t10").value = "";
}

function ajouterLigne() {
    var newLi = document.getElementById("modeleLigne").cloneNote(true);
    var lastLi = document.getElementById("lastLigne");

}