'use strict';

const modal = document.querySelector('.modal');
const btnOpen = document.querySelector('.btn--open');
const btnClose = document.querySelector('.modal__close');


btnOpen.addEventListener('click', () => {
    modal.classList.add('modal--open');
});

modal.addEventListener('click', (evt) => {
    if (evt.target === modal) {
        modal.classList.remove('modal--open');
    }
});

btnClose.addEventListener('click', () => {
    modal.classList.remove('modal--open');
});



const tooltips = document.querySelectorAll('.tooltip');

tooltips.forEach((item) => {
    item.addEventListener('mouseover', (evt) => {
        evt.currentTarget.classList.add('tooltip-animated');
    });

    item.addEventListener('mouseleave', (evt) => {
        evt.currentTarget.classList.remove('tooltip-animated');
    });
});



const menu = document.querySelector('.menu');
const burgerBtn = document.querySelector('.burger');

burgerBtn.addEventListener('click', () => {
    menu.classList.toggle('menu--open');
});



const accordeonQustion = document.querySelectorAll('.accordeon__qustion');

accordeonQustion.forEach((item) => {
    item.addEventListener('click', () => {
        const clickedAnswer = item.parentElement.querySelector('.accordeon__answer');

        item.classList.toggle('accordeon__qustion--active');
        clickedAnswer.classList.toggle('accordeon__answer--visible');

        if (clickedAnswer.classList.contains('accordeon__answer--visible')) {
            clickedAnswer.style.maxHeight = clickedAnswer.scrollHeight + 'px';
        } else {
            clickedAnswer.style.maxHeight = null;
        }
    });
});

window.addEventListener('load', () => {
    const firstQuestion = accordeonQustion[0];
    if (firstQuestion) {
        const firstAnswer = firstQuestion.parentElement.querySelector('.accordeon__answer');
        
        firstQuestion.classList.add('accordeon__qustion--active');
        firstAnswer.classList.add('accordeon__answer--visible');
        firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
    }
});




const tabLinks = document.querySelectorAll('.tablinks');
const tabContents = document.querySelectorAll('.tabcontent');

tabLinks.forEach((btn) => {
    btn.addEventListener('click', openTabs);
});

function openTabs(evt) {
    const btnTarget = evt.currentTarget;
    const day = btnTarget.dataset.day;

    tabContents.forEach((content) => {
        content.classList.remove('tabcontent-active');
    });

    tabLinks.forEach((btn) => {
        btn.classList.remove('tablinks-active');
    });

    document.querySelector(`#${day}`).classList.add('tabcontent-active');
    btnTarget.classList.add('tablinks-active');
}