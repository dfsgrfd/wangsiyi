// 添加一些交互功能
document.addEventListener('DOMContentLoaded', function() {
    const profilePic = document.querySelector('.profile-pic');
    
    // 添加点击图片放大效果
    profilePic.addEventListener('click', function() {
        this.classList.toggle('enlarged');
    });
    
    // 添加页面加载完成提示
    console.log("王思怡的网页加载完成！");
});

// 添加一个函数来改变页面主题颜色
function changeTheme() {
    const body = document.body;
    const header = document.querySelector('header');
    
    if (body.style.background === 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)') {
        body.style.background = 'linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%)';
        header.style.background = 'linear-gradient(90deg, #ff9a9e 0%, #fad0c4 100%)';
    } else {
        body.style.background = 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)';
        header.style.background = 'linear-gradient(90deg, #a18cd1 0%, #fbc2eb 100%)';
    }
}

// 添加一个函数来显示隐藏的信息
function showMoreInfo() {
    const moreInfo = document.getElementById('more-info');
    if (moreInfo.style.display === 'none') {
        moreInfo.style.display = 'block';
    } else {
        moreInfo.style.display = 'none';
    }
}