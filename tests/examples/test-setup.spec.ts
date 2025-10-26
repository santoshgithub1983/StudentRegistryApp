import { test, expect } from '@playwright/test';

test.describe('Student Cards Presence', () => {
  test('should display student cards on page load', async ({ page }) => {
    // Navigate to the main page
    await page.goto('/');

    // Wait for the page to load and student grid to be visible
    await page.waitForSelector('.students-grid', { state: 'visible' });

    // Check that student cards container exists
    const studentGrid = page.locator('.students-grid');
    await expect(studentGrid).toBeVisible();

    // Check that at least one student card is present
    const studentCards = page.locator('.student-card');
    await expect(studentCards.first()).toBeVisible();

    // Verify we have multiple student cards (at least 1, but typically more)
    const cardCount = await studentCards.count();
    expect(cardCount).toBeGreaterThan(0);

    console.log(`✅ Found ${cardCount} student cards on the page`);
  });

  test('should display student information in cards', async ({ page }) => {
    await page.goto('http://localhost:4321/');
    await page.waitForSelector('.student-card');

    // Check first student card for expected content
    const firstCard = page.locator('.student-card').first();

    // Verify student name is present and not empty
    const studentName = firstCard.locator('.student-name');
    await expect(studentName).toBeVisible();
    const nameText = await studentName.textContent();
    expect(nameText?.trim().length).toBeGreaterThan(0);

    // Verify student email is present
    const studentEmail = firstCard.locator('.student-email');
    await expect(studentEmail).toBeVisible();

    // Verify major is displayed
    const studentMajor = firstCard.locator('.value').first(); // First .value is major
    await expect(studentMajor).toBeVisible();

    // Verify GPA is displayed and in correct format
    const studentGPA = firstCard.locator('.value.gpa');
    await expect(studentGPA).toBeVisible();
    const gpaText = await studentGPA.textContent();
    expect(gpaText).toMatch(/^\d+\.\d+$/); // Should be format like "3.8"

    // Verify enrollment status is shown
    const enrollmentStatus = firstCard.locator('.status');
    await expect(enrollmentStatus).toBeVisible();
    const statusText = await enrollmentStatus.textContent();
    expect(statusText).toMatch(/(Enrolled|Not Enrolled)/);
  });

  test('should display course tags for students', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.student-card');

    const firstCard = page.locator('.student-card').first();

    // Check that courses section exists
    const coursesSection = firstCard.locator('.courses-section');
    await expect(coursesSection).toBeVisible();

    // Check that at least one course tag exists
    const courseTags = firstCard.locator('.course-tag');
    await expect(courseTags.first()).toBeVisible();

    // Verify course tags have content
    const firstCourseTag = courseTags.first();
    const courseText = await firstCourseTag.textContent();
    expect(courseText?.trim().length).toBeGreaterThan(0);
  });
});
