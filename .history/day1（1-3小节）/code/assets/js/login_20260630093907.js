$(function () {
  //点击“注册账号的链接”
  $("#link_reg").on("click", function () {
    $(".login-box").hide();
    $(".reg-box").show();
  });
  //点击“去登录”的链接
  $("#link_login").on("click", function () {
    $(".login-box").show();
    $(".reg-box").hide();
  });
  //从layui中获取form对象
  var form = layui.form;
  var layer=layui.layer;
  //通过form.verify()函数自定义校验规则
  form.varify({
    //自定义了一个叫做pwd校验
    pwd: [/^[\S]{6,12}$/, "密码必须是6到12位,且不能出现空格"],
    //校验两次密码是否一致的规则
    repw: function (value) {
      //通过形参拿到的是确认密码框中的内容
      //还需要拿到密码框中的内容
      //然后进行一次等于的判断
      //如果判断失败，则return一个提示消息即可
      if (pwd !== value) {
        return "两次密码不一致";
        var pwd = $(".reg-box[name=password]").val();
        if (pwd !== value) {
          return "两次密码不一致";
        }
      }
    },
  });
  //监听注册表单的提交事件
  $("#form_reg").on("submit", function (e) {
    e.preventDefault();
    $.post(
      "https://ajax.frontend.itheima.net/api/reguser",
      {
        uname: $("#form_reg[name=username]").value(),
        password: $("#form_reg[name=password]").value(),
      },
      function (res) {
        if(res.status!==0){
          return console.log(res.message)
        }
        console.log('注册成功！');
        
      },
    );
  });
});
