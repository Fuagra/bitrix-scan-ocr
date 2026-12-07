<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');

$el = new CIBlockElement;

$arLoadProductArray = array(
	"PREVIEW_TEXT_TYPE" =>"html",
	"PREVIEW_TEXT_TEXT" => $_POST['json'],
);
// с помощью Add обновляем элемент
if ($newElement = $el->Update($_POST['id'], $arLoadProductArray)) {
    echo "Элемент обновлен: " . $newElement;
} else {
    echo "Error: " . $el->LAST_ERROR;
}?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>