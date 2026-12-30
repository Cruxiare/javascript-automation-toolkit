"use strict";
const highPriorityOverdueThreshold = 4;
const normalPriorityOverdueThreshold = 24;
const urgentPriorityOverdueThreshold = 1;
const tickets = [
    { id: 1, customer: "John Doe", priority: "high", hoursOpen: 5, closed: "no" },
    { id: 2, customer: "Jane Smith", priority: "high", hoursOpen: 4, closed: "no" },
    { id: 3, customer: "Bob Johnson", priority: "normal", hoursOpen: 30, closed: "no" },
    { id: 4, customer: "Alice Brown", priority: "normal", hoursOpen: 10, closed: "no" },
    { id: 5, customer: "Charlie Wilson", priority: "high", hoursOpen: 50, closed: "yes" },
    { id: 6, customer: "David Lee", priority: "urgent", hoursOpen: 2, closed: "no" },
];
function isTicketOverdue(ticket) {
    if (ticket.closed === "yes") {
        return false;
    }
    else if (ticket.priority === "high" && ticket.hoursOpen > highPriorityOverdueThreshold) {
        return true;
    } else if (ticket.priority === "normal" && ticket.hoursOpen > normalPriorityOverdueThreshold) {
        return true;
    } else if (ticket.priority === "urgent" && ticket.hoursOpen > urgentPriorityOverdueThreshold) {
        return true;
    }
    return false;
}
function getNumberOfOpenTickets(tickets) {
    return tickets.filter(ticket => ticket.closed === "no").length;
}
function getNumberOfOverdueTickets(tickets) {
    return tickets.filter(isTicketOverdue).length;
}
function listOpenTickets(tickets) {
    const openTickets = tickets.filter(ticket => ticket.closed === "no");
    console.log("Open Tickets:");
    openTickets.forEach(ticket => {
            console.log(`Ticket ID: ${ticket.id}, Customer: ${ticket.customer}, Priority: ${ticket.priority}, Hours Open: ${ticket.hoursOpen} ${isTicketOverdue(ticket) ? "(Overdue)" : "(On time)"}`);
    });
}

const openTicketsCount = getNumberOfOpenTickets(tickets);
const totalOverdueCount = getNumberOfOverdueTickets(tickets);

console.log('Is ticket 1 overdue?', isTicketOverdue(tickets[0]));
console.log('Is ticket 2 overdue?', isTicketOverdue(tickets[1]));
console.log('Is ticket 3 overdue?', isTicketOverdue(tickets[2]));
console.log('Is ticket 4 overdue?', isTicketOverdue(tickets[3]));
console.log('Is ticket 5 overdue?', isTicketOverdue(tickets[4]));
console.log('Is ticket 6 overdue?', isTicketOverdue(tickets[5]));
console.log(`Number of open tickets: ${openTicketsCount}`);
console.log(`Number of overdue tickets: ${totalOverdueCount}`);
listOpenTickets(tickets);

tickets[1].hoursOpen = 5;
const updatedOverdueCount = getNumberOfOverdueTickets(tickets);
const updatedOpenTicketsCount = getNumberOfOpenTickets(tickets);
console.log(`\nUpdated number of open tickets: ${updatedOpenTicketsCount}`);
console.log(`Updated number of overdue tickets: ${updatedOverdueCount}`);

tickets[1].hoursOpen = 4;
tickets[0].closed = "yes";
const finalOverdueCount = getNumberOfOverdueTickets(tickets);
const finalOpenTicketsCount = getNumberOfOpenTickets(tickets);
console.log(`\nFinal number of open tickets: ${finalOpenTicketsCount}`);
console.log(`Final number of overdue tickets: ${finalOverdueCount}`);

const emptyTickets = [];
const emptyOpenTicketsCount = getNumberOfOpenTickets(emptyTickets);
const emptyOverdueCount = getNumberOfOverdueTickets(emptyTickets);
console.log(`\nEmpty tickets - Open: ${emptyOpenTicketsCount}, Overdue: ${emptyOverdueCount}`);