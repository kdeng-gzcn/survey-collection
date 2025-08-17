// 获取图片数据
async function getImagesFromRepo() {
    const response = await fetch('https://script.google.com/macros/s/AKfycbxL2OPHWoKiCzVR7g8JbRx1SK6mjk0KvAomU31dZuzpOab8KtAmkYS5JhnjrErhl9fK/exec', {
        method: 'GET'
    });
    const data = await response.json();
    return data.filter(file => file.name.endsWith('.color.png') || file.name.endsWith('.jpg'));
}

// 动态生成问卷问题
getImagesFromRepo().then(images => {
    const form = document.getElementById('survey-form');
    images.forEach((image, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.classList.add('question');
        questionDiv.innerHTML = `
            <label>Image ${index + 1}: ${image.name}</label><br>
            <img src="${image.download_url}" alt="Image ${index + 1}" width="300"><br>
            <label for="orientation-${index}">What is the orientation of the object in the image?</label><br>
            <input type="radio" name="orientation-${index}" value="Up"> Up<br>
            <input type="radio" name="orientation-${index}" value="Down"> Down<br>
            <input type="radio" name="orientation-${index}" value="Left"> Left<br>
            <input type="radio" name="orientation-${index}" value="Right"> Right<br>
            <input type="radio" name="orientation-${index}" value="Front"> Front<br>
            <input type="radio" name="orientation-${index}" value="Back"> Back<br>
            <input type="text" name="other-${index}" placeholder="Other (optional)">
        `;
        form.appendChild(questionDiv);
    });
});

// 提交问卷并收集数据
document.getElementById('submit-btn').addEventListener('click', function() {
    const formData = new FormData(document.getElementById('survey-form'));
    const responses = [];

    // 收集表单数据
    formData.forEach((value, key) => {
        responses.push({ question: key, response: value });
    });

    console.log(responses);  // 在控制台查看答案

    // 将数据发送到 Google Sheets
    fetch('https://script.google.com/macros/s/AKfycbxL2OPHWoKiCzVR7g8JbRx1SK6mjk0KvAomU31dZuzpOab8KtAmkYS5JhnjrErhl9fK/exec', {
        method: 'POST',
        headers: {
            'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(responses)
    })
    .then(response => response.json())
    .then(result => {
        console.log('Success:', result);
        alert('Your response has been recorded!');
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was an error submitting your response. Please try again.');
    });
});
