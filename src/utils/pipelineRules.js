export function canDrag(lead){
    return lead.stage !=="Won" && lead.stage !== "Lost";
}

export function needsPopup(fromStage, toStage){
    if (toStage === "Won"){
        return "won";
    }
    if(toStage === "Lost"){
        return "lost";
    }
    return null;
}

export function validateLost(reason){
    return reason.trim().length > 10;
}

export function validateWon(dealValue){
    const value = Number(dealValue);
    return Number.isFinite(value) && value >0 ;
}

export function daysInStage(lead,today =new Date()){
    const stageDate = new Date(lead.stageChangedAt);

    const start = new Date(
        stageDate.getFullYear(),
        stageDate.getMonth(),
        stageDate.getDate()
    );

    const end = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const difference = end -start;
    return Math.floor(difference /(1000 * 60 * 60 * 24));
}

export function  followUpLabel(lead, today = new Date()){
    if(!lead.followUp){
        return{
            label:"No follow-up scheduled",
            overdue: false
        };
    }

    const followUpDate = new Date(`${lead.followUp}T00:00:00`);

    const currentDate = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );
    return{
        label:`Follow up . ${lead.followUp}`,
        overdue:followUpDate<currentDate
    };
}