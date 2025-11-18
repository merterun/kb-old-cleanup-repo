// Get all dropdowns with the 'dropdown' class
var dropdowns = document.querySelectorAll('.dropdown');

// Add event listener for each dropdown
dropdowns.forEach(function(dropdown) {
    // When dropdown is shown, close other dropdowns
    dropdown.addEventListener('show.bs.dropdown', function () {
        dropdowns.forEach(function(otherDropdown) {
            if (otherDropdown !== dropdown) {
                var otherDropdownToggle = otherDropdown.querySelector('[data-bs-toggle="dropdown"]');
                var otherDropdownInstance = bootstrap.Dropdown.getInstance(otherDropdownToggle);
                otherDropdownInstance.hide();
            }
        });
    });

    // Prevent the dropdown from closing when clicking inside
    dropdown.addEventListener('click', function (event) {
        event.stopPropagation();
    });

    // When clicking outside, close the dropdown
    document.addEventListener('click', function (event) {
        dropdowns.forEach(function(dropdown) {
            var dropdownMenu = dropdown.querySelector('.dropdown-menu');
            var isClickInside = dropdownMenu.contains(event.target);
            var dropdownToggle = dropdown.querySelector('[data-bs-toggle="dropdown"]');
            var dropdownInstance = bootstrap.Dropdown.getInstance(dropdownToggle);

            if (!isClickInside) {
                dropdownInstance.hide();
            }
        });
    });
});
