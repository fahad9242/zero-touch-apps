import { describe, it, expect } from 'vitest';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const dom = new JSDOM(html);
const document = dom.window.document;
const localStorage = dom.window.localStorage;

describe('Todo App', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = html;
  });

  it('should add a new todo item', () => {
    const input = document.querySelector('input');
    const button = document.querySelector('button');
    input.value = 'New Todo';
    button.click();
    expect(document.querySelectorAll('li').length).toBe(1);
    expect(document.querySelectorAll('li')[0].textContent).toBe('New Todo');
  });

  it('should mark a todo as complete', () => {
    const input = document.querySelector('input');
    const button = document.querySelector('button');
    input.value = 'New Todo';
    button.click();
    const todo = document.querySelectorAll('li')[0];
    todo.click();
    expect(todo.classList.contains('completed')).toBe(true);
    expect(todo.style.textDecoration).toBe('line-through');
  });

  it('should delete a todo item', () => {
    const input = document.querySelector('input');
    const button = document.querySelector('button');
    input.value = 'New Todo';
    button.click();
    const todo = document.querySelectorAll('li')[0];
    const deleteButton = todo.querySelector('button');
    deleteButton.click();
    expect(document.querySelectorAll('li').length).toBe(0);
  });

  it('should show a count of remaining incomplete items', () => {
    const input = document.querySelector('input');
    const button = document.querySelector('button');
    input.value = 'New Todo';
    button.click();
    input.value = 'New Todo 2';
    button.click();
    const count = document.querySelector('.count');
    expect(count.textContent).toBe('2 items left');
    const todo = document.querySelectorAll('li')[0];
    todo.click();
    expect(count.textContent).toBe('1 item left');
  });

  it('should persist todos in localStorage', () => {
    const input = document.querySelector('input');
    const button = document.querySelector('button');
    input.value = 'New Todo';
    button.click();
    window.location.reload();
    expect(document.querySelectorAll('li').length).toBe(1);
    expect(document.querySelectorAll('li')[0].textContent).toBe('New Todo');
  });

  it('should not throw any console errors on load or interaction', () => {
    const input = document.querySelector('input');
    const button = document.querySelector('button');
    input.value = 'New Todo';
    button.click();
    const todo = document.querySelectorAll('li')[0];
    todo.click();
    const deleteButton = todo.querySelector('button');
    deleteButton.click();
    expect(dom.window.console.error).not.toHaveBeenCalled();
  });

  it('should be usable on a mobile screen', () => {
    dom.window.innerWidth = 375;
    dom.window.innerHeight = 667;
    dom.window.dispatchEvent(new dom.window.Event('resize'));
    const input = document.querySelector('input');
    const button = document.querySelector('button');
    input.value = 'New Todo';
    button.click();
    expect(document.querySelectorAll('li').length).toBe(1);
    expect(document.querySelectorAll('li')[0].textContent).toBe('New Todo');
  });
});