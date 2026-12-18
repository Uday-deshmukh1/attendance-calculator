document.getElementById('calculate').addEventListener('click', calculateAttendance);

function calculateAttendance() {
    const target = Number(document.getElementById('percentage').value);
    const requiredPercentage = target / 100;
    const presentInput = document.getElementById('present').value.trim();
    const totalInput = document.getElementById('total').value.trim();
    const present = Number(presentInput);
    const total = Number(totalInput);
    const resultDiv = document.getElementById('result');
    const resultText = document.querySelector('.result-text');
    const attendanceInfo = document.querySelectorAll('.attendance-info');

    if (!presentInput || !totalInput || !Number.isInteger(present) || !Number.isInteger(total) || present < 0 || total <= 0 || present > total || total > 1000000000 || !Number.isInteger(target) || target <= 0 || target > 100) {
        resultText.textContent = "Please enter valid whole class counts (up to 1,000,000,000). Present must be between 0 and total; the target must be a whole percentage from 1 to 100.";
        attendanceInfo[0].textContent = '';
        attendanceInfo[1].textContent = '';
        return;
    }

    const currentPercent = (present / total) * 100;
    const resultContainer = document.querySelector('.result');
    resultContainer.style.display = 'block';

    if (requiredPercentage === 1) {
        if (present === total) {
            resultText.textContent = "You can bunk for 0 more days.";
            attendanceInfo[0].textContent = `Current Attendance: ${present}/${total} → ${currentPercent.toFixed(2)}%`;
            attendanceInfo[1].textContent = `Attendance Then: ${present}/${total} → ${currentPercent.toFixed(2)}%`;
            attendanceInfo[1].classList.add('highlight');
        } else {
            resultText.textContent = "It is impossible to attain 100% attendance.";
            attendanceInfo[0].textContent = `Current Attendance: ${present}/${total} → ${currentPercent.toFixed(2)}%`;
            attendanceInfo[1].textContent = '';
        }
        return;
    }

    if (present * 100 >= target * total) {
        const x = Math.floor((present * 100 - target * total) / target);
        const futureTotal = total + x;
        const futureAttendance = (present / futureTotal) * 100;

        resultText.textContent = `You can bunk for ${x} more days.`;
        attendanceInfo[0].textContent = `Current Attendance: ${present}/${total} → ${currentPercent.toFixed(2)}%`;
        attendanceInfo[1].textContent = `Attendance Then: ${present}/${futureTotal} → ${futureAttendance.toFixed(2)}%`;
        attendanceInfo[1].classList.add('highlight');
    } else {
        const numerator = target * total - 100 * present;
        const denominator = 100 - target;
        const x = Math.ceil(numerator / denominator);
        const futureTotal = total + x;
        const futurePresent = present + x;
        const futureAttendance = (futurePresent / futureTotal) * 100;

        resultText.textContent = `You need to attend ${x} more classes to attain ${target}% attendance.`;
        attendanceInfo[0].textContent = `Current Attendance: ${present}/${total} → ${currentPercent.toFixed(2)}%`;
        attendanceInfo[1].textContent = `Attendance Required: ${futurePresent}/${futureTotal} → ${futureAttendance.toFixed(2)}%`;
        attendanceInfo[1].classList.add('highlight');
    }
}

document.getElementById('present').value = 100;
document.getElementById('total').value = 100;
calculateAttendance();
