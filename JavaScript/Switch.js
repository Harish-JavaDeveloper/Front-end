let status="open";

switch(status){
    case "open": 
        console.log("Bug Reported")
        break
    
    case "In Progress" :
        console.log("Developer Working on bug")
        break

    case "Fixed":
        console.log("Developer fixed the bug")
        break
    
    case "Closed":
        console.log("Retest complete.  bug verifed and closed")
        break
    
    default:
        console.log("invalid bug status")

}

let statusCode=501

switch(statusCode){
    case 200: console.log("ok")
            break
    case 201: console.log("Created")
            break
    case 400: console.log("Bad Request")
            break
    case 401: console.log("Unaurthorized")
            break
    case 403: console.log("Forbidden")
            break
    case 404: console.log("Not Found")
            break
    case 500: console.log("internal server error")
            break
    default: console.log("Unknown status code")







}