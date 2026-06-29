export function calculateGPA(subjects) {

    let totalCredits = 0;

    let totalPoints = 0;

    subjects.forEach(subject => {

        const credits = Number(subject.credits);

        const grade = Number(subject.grade);

        if (

            !isNaN(credits) &&

            !isNaN(grade)

        ) {

            totalCredits += credits;

            totalPoints +=

                credits * grade;

        }

    });

    const gpa =

        totalCredits === 0

            ? 0

            : totalPoints / totalCredits;

    return {

        totalCredits,

        totalPoints,

        gpa,

    };

}