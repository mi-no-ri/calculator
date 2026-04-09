$(document).ready(function () {
    // 現在までの入力値。配列
    let input = [];
    // 入力したボタンが数字のときは0，演算子のときは1 ※0と演算子が最初に入力されることを防ぐため初期値は1にしておく
    let flg = 1;
    // inputを結合したもの
    let expression;
    // 計算結果
    let result;


    // ディスプレイに0を表示
    $('#display').text("0");


    // 1〜9の数字ボタンをクリックする
    $(".nutural-number").click(function () {

        // 入力したのは数字
        flg = 0;

        // クリックしたボタンの数値をinputに追加
        input.push($(this).text());

        // inputの数値を結合　※この時点では数字が並んでいるだけ
        expression = input.join("");

        // ディスプレイに表示する
        $("#display").text(expression);
    });



    // 0をクリックする
    $(".zero").click(function () {

        // 先頭でいきなり0を押した場合は何もしない
        if (input.length === 0) {
            return;
        }


        // 現在の入力を文字列にする currentは処理用に定義
        let current = input.join("");

        // currentを演算子で分割する
        let parts = current.split(/[\+\-\*\/]/);

        // 分割した中で最後の要素を取得する
        let lastNumber = parts[parts.length - 1];

        // 取得した最後の要素が0の場合は何もしない
        if ((lastNumber === "0")) {
            return;
        }


        // 入力したのは数字
        flg = 0;

        // クリックしたボタンの数値をinputに追加
        input.push($(this).text());

        // inputの数値を結合　※この時点では数字が並んでいるだけ
        expression = input.join("");

        // ディスプレイに表示する
        $("#display").text(expression);
    });



    // 00をクリックする
    $(".zerozero").click(function () {

        // 先頭でいきなり00を押した場合は何もしない
        if (input.length === 0) {
            return;
        }

        // 最後に入力したのが数字である場合
        if (flg === 0) {
            // 入力したのは数字
            flg = 0;

            // クリックしたボタンの数値をinputに追加
            input.push($(this).text());

            // inputの数値を結合　※この時点では数字が並んでいるだけ
            expression = input.join("");

            // ディスプレイに表示する
            $("#display").text(expression);
        }
    });



    // 演算子ボタンをクリックする
    $(".calculate").click(function () {

        // クリックしたボタンの演算子を取得し、変数calに入れる
        let cal = $(this).text();

        // 最後に入力したのが数字である場合
        if (flg === 0) {
            // 入力したのは演算子
            flg = 1;

            // クリックしたボタンの演算子をinputに追加
            input.push(cal);

            // inputの数字と演算子を結合　※この時点では並んでいるだけ
            expression = input.join("");

            // ディスプレイに表示する
            $("#display").text(expression);
        }
    });



    // 小数点ボタンをクリックする
    $(".dot").click(function () {
        // 直前が演算子である場合
        if (flg === 1) {
            // 0を入力
            input.push("0");
        }

        // 現在の入力を文字列にする currentは処理用に定義
        let current = input.join("");

        // currentを演算子で分割する
        let parts = current.split(/[\+\-\*\/]/);

        // 分割した中で最後の要素を取得する
        let lastNumber = parts[parts.length - 1];

        // lastNumberの中に小数点が含まれない場合
        if (!lastNumber.includes(".")) {
            // 配列inputに.を追加
            input.push(".");
        }

        // inputの要素を結合　※この時点では並んでいるだけ
        expression = input.join("");

        // 入力したのは数字
        flg = 0;

        // ディスプレイに表示する
        $("#display").text(expression);
    });



    // イコールボタンをクリックする
    $(".equal").click(function () {

        // 最後に入力したのが数字である場合
        if (flg === 0) {
            // 入力したのは演算子
            flg = 1;

            // 文字列expressionを数字として計算
            result = eval(expression);

            // 小数点以下を10桁に丸め、浮動小数点にする
            result = parseFloat(result.toFixed(10));

            // ディスプレイに表示
            $("#display").text(result);

            // resultは数字なので、次の計算のために文字列にする
            input = [result.toString()];
        }
    });

    // ACボタンをクリックする
    $(".ac").click(function () {

        // 初期値に戻す
        input = [];
        flg = 1;
        expression = "";
        result = 0;

        // ディスプレイに0を表示
        $('#display').text("0");
    });
});