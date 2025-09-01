$(document).ready(function(){
   
    $('.Partn, .partne').hide();

    
    $('#Part').click(function(){
        $('.Partn').show();
        $('.partne').hide();
    });

    
    $('#Custom').click(function(){
        $('.partne').show();
        $('.Partn').hide();
    });
});