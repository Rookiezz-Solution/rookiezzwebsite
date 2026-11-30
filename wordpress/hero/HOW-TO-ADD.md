# How to add the new hero to your homepage

This takes about 5 minutes. You do it inside WordPress, and nothing goes live until you click **Update**.

1. Log in to WordPress and open **Pages**. Hover over your homepage and click **Edit with Elementor**.
2. Click the top section, the one with the photo slider. Right-click its handle and choose **Duplicate**, then hide the original: open **Advanced > Responsive** and turn on **Hide on Desktop / Tablet / Mobile**. This way you can switch back in one click.
3. In the left panel, search for the **HTML** widget and drag it to the very top of the page.
4. Open `elementor-hero.html`, select everything (Ctrl/Cmd + A), copy it, and paste it into the HTML widget's box.
5. Click the section that holds the HTML widget. Under **Layout**, set **Content Width** to **Full Width** and set the padding to **0** on all sides.
6. Click **Preview** (the eye icon) to check it, then click **Update**.

## Changing the words

In the pasted code, look for these lines and change only the text between the tags:

- `Odoo · Web · Automation` is the small label above the headline
- `Run your business` and `on smarter software.` are the two lines of the headline
- `We craft intelligent digital solutions…` is the line under the headline
- `href="/contact/"` and `href="/service/"` are where the two buttons go

The numbers on the cards (₹48.2L, 126 hours and so on) are example figures. Change them to real ones if you have them.

## Going back

Delete the HTML widget and turn the old section's "Hide" switches off again.
